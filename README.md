# ⚡ TracePulse

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=1,12,24,30&height=180&section=header&text=TracePulse&fontSize=48&fontColor=38BDF8&animation=fadeIn&fontAlignY=38&desc=High-Throughput%20Log%20Streaming%20%26%20Anomaly%20Observability&descAlignY=58&descSize=16" width="100%" alt="TracePulse Banner" />

<p align="center">
  <strong>High-Throughput Real-Time Log Streaming, Regex Live Filter & Automated Error Spike Anomaly Detection.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Transport-WebSockets_%2F_Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white" />
  <img src="https://img.shields.io/badge/Mode-Real--Time_Tail-38BDF8?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Alerts-Anomaly_Detector-EF4444?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" />
</p>

<p align="center">
  <a href="#-key-features">Key Features</a> &bull;
  <a href="#-architecture">Architecture</a> &bull;
  <a href="#-quick-start">Quick Start</a> &bull;
  <a href="#-author">Author</a>
</p>

</div>

---

## 🌟 Overview

**TracePulse** is a lightweight, high-performance real-time observability log tailing engine (Datadog & Loggly Lite).

Engineered to monitor distributed Node.js microservices, TracePulse provides zero-latency **`tail -f` log streaming**, instant **regex and service filtering**, and an automated **anomaly detection engine** that triggers alert alarms during abnormal error burst rates.

---

## 🚀 Key Features

* **📡 Real-Time `tail -f` Log Streaming:** Stream hundreds of lines of logs per second directly into an in-browser obsidian terminal.
* **🚨 Automated Anomaly Detection:** Real-time sliding window error-burst frequency analyzer that sounds alarms upon fault spikes.
* **🔍 Instant Substring & Regex Filtering:** Filter multi-service microservice logs by log level (`INFO`, `WARN`, `ERROR`) or keywords in under 5ms.
* **⚡ Simple HTTP Ingestion Endpoint:** Single `POST /api/logs/ingest` hook compatible with any language (Node.js, Go, Python, Rust, PHP).
* **🧪 1-Click Cluster Traffic Simulator:** Stress-test the log tail with instant simulated microservice bursts and error cascades.

---

## ⚡ Quick Start

### 1. Clone & Install
```bash
git clone https://github.com/SahilRajput2266/TracePulse.git
cd TracePulse
npm install
```

### 2. Run Locally
```bash
npm start
```

Open your browser at:
```
http://localhost:5550
```

---

## 👨‍💻 Author

**Sahil Chauhan (Sahil Rajput)**
* Website: [sahilchauhan.dev](https://www.sahilchauhan.dev)
* GitHub: [@SahilRajput2266](https://github.com/SahilRajput2266)
* Email: [sahilrajput6244@gmail.com](mailto:sahilrajput6244@gmail.com)
* LinkedIn: [Sahil Chauhan](https://www.linkedin.com/in/sahil-chauhan-6bb687237)

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
