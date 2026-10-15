const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const io = new Server(server, { cors: { origin: '*' } });

// In-Memory Ring Buffer for Recent Logs
const MAX_LOGS = 500;
const logBuffer = [];
let recentErrorTimestamps = [];

function checkAnomalyAlert() {
  const now = Date.now();
  // Filter errors in the last 15 seconds
  recentErrorTimestamps = recentErrorTimestamps.filter(t => now - t < 15000);
  if (recentErrorTimestamps.length >= 4) {
    io.emit('anomaly:detected', {
      errorCount: recentErrorTimestamps.length,
      windowSec: 15,
      timestamp: new Date().toISOString()
    });
  }
}

// Ingestion API (Microservices send logs here)
app.post('/api/logs/ingest', (req, res) => {
  const { service, level, message, metadata } = req.body;
  const logEntry = {
    id: 'log_' + Math.random().toString(36).substring(2, 9),
    timestamp: new Date().toISOString(),
    service: service || 'core-gateway',
    level: (level || 'INFO').toUpperCase(),
    message: message || 'Execution step finished',
    metadata: metadata || {}
  };

  logBuffer.unshift(logEntry);
  if (logBuffer.length > MAX_LOGS) logBuffer.pop();

  if (logEntry.level === 'ERROR' || logEntry.level === 'FATAL') {
    recentErrorTimestamps.push(Date.now());
    checkAnomalyAlert();
  }

  io.emit('log:entry', logEntry);
  res.status(201).json({ success: true, id: logEntry.id });
});

// Seed Initial Cluster Logs
const sampleServices = ['auth-mesh', 'payment-svc', 'redis-cache', 'database-pg', 'api-gateway'];
for (let i = 0; i < 20; i++) {
  logBuffer.push({
    id: 'log_' + Math.random().toString(36).substring(2, 9),
    timestamp: new Date(Date.now() - (20 - i) * 3000).toISOString(),
    service: sampleServices[i % sampleServices.length],
    level: i === 3 || i === 12 ? 'ERROR' : i % 5 === 0 ? 'WARN' : 'INFO',
    message: i === 3 ? 'Connection pool timeout connecting to postgres-replica' : `Processed request cluster node #${i+1} with 200 OK`,
    metadata: { latencyMs: 14 + (i * 3) }
  });
}

io.on('connection', (socket) => {
  socket.emit('logs:init', logBuffer);

  socket.on('logs:clear', () => {
    logBuffer.length = 0;
    io.emit('logs:cleared');
  });
});

const PORT = process.env.PORT || 5550;
server.listen(PORT, () => {
  console.log(`===================================================`);
  console.log(`  🚀 TracePulse Log Streaming Engine on port ${PORT}`);
  console.log(`  🌐 Local URL: http://localhost:${PORT}`);
  console.log(`===================================================`);
});
