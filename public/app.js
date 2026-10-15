/**
 * TracePulse - Real-time Log Stream Engine
 */
(function () {
  'use strict';
  const socket = io();

  let allLogs = [];
  let currentLevelFilter = 'ALL';
  let searchTerm = '';

  const logContainer = document.getElementById('logContainer');
  const logViewport = document.getElementById('logViewport');
  const logCount = document.getElementById('logCount');
  const searchInput = document.getElementById('searchInput');
  const autoscrollCheck = document.getElementById('autoscrollCheck');
  const anomalyBanner = document.getElementById('anomalyBanner');
  const btnTrafficBurst = document.getElementById('btnTrafficBurst');
  const btnErrorSpike = document.getElementById('btnErrorSpike');
  const btnClearLogs = document.getElementById('btnClearLogs');

  socket.on('logs:init', (logs) => {
    allLogs = logs || [];
    render();
  });

  socket.on('log:entry', (entry) => {
    allLogs.unshift(entry);
    if (allLogs.length > 500) allLogs.pop();
    render();
  });

  socket.on('anomaly:detected', (alert) => {
    anomalyBanner.style.display = 'block';
    setTimeout(() => { anomalyBanner.style.display = 'none'; }, 6000);
  });

  socket.on('logs:cleared', () => {
    allLogs = [];
    render();
  });

  function render() {
    let filtered = allLogs;
    if (currentLevelFilter !== 'ALL') {
      filtered = filtered.filter(l => l.level === currentLevelFilter);
    }
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(l => l.message.toLowerCase().includes(q) || l.service.toLowerCase().includes(q));
    }

    logCount.textContent = `${filtered.length} Entries`;
    logContainer.innerHTML = '';

    // Show oldest to newest for tail feel
    const reversed = [...filtered].reverse();
    reversed.forEach(l => {
      const row = document.createElement('div');
      row.className = 'log-row';
      row.innerHTML = `
        <span class="log-ts">${l.timestamp.split('T')[1].replace('Z','')}</span>
        <span class="log-svc">${l.service}</span>
        <span class="log-badge ${l.level.toLowerCase()}">${l.level}</span>
        <span class="log-msg">${escapeHtml(l.message)}</span>
      `;
      logContainer.appendChild(row);
    });

    if (autoscrollCheck.checked) {
      logViewport.scrollTop = logViewport.scrollHeight;
    }
  }

  // Level Pills
  document.querySelectorAll('.level-pill').forEach(p => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.level-pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
      currentLevelFilter = p.dataset.level;
      render();
    });
  });

  // Search Filter
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.trim();
    render();
  });

  // Simulator Buttons
  btnTrafficBurst.addEventListener('click', () => {
    const svcs = ['auth-mesh', 'api-gateway', 'payment-svc', 'redis-cache'];
    for (let i = 0; i < 6; i++) {
      fetch('/api/logs/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: svcs[i % svcs.length],
          level: 'INFO',
          message: `Dispatched incoming async request ID #req_${Math.random().toString(36).substring(2,7)}`
        })
      });
    }
  });

  btnErrorSpike.addEventListener('click', () => {
    for (let i = 0; i < 5; i++) {
      fetch('/api/logs/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service: 'payment-svc',
          level: 'ERROR',
          message: `CRITICAL: Upstream payment provider socket timed out after 5000ms [Cluster EU-West-${i+1}]`
        })
      });
    }
  });

  btnClearLogs.addEventListener('click', () => socket.emit('logs:clear'));

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

})();
