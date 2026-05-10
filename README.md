# ⚡ AI-Powered Smart Energy Monitoring & Bill Prediction System

> **A modern, production-ready IoT dashboard for real-time telemetry, historical analytics, and AI-driven bill prediction.**

![Dashboard Preview](https://img.shields.io/badge/Status-Active-success)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?logo=tailwindcss)
![Blynk](https://img.shields.io/badge/IoT-Blynk_Cloud-00B26E)

## 📌 Project Overview
This project is a high-fidelity web dashboard built for a **Final Year Engineering Major Project**. It connects to physical IoT hardware (like an ESP32 or NodeMCU) via the **Blynk Cloud API** to stream live electrical parameters. 

It features an industrial SaaS-level UI with smooth animations, animated telemetry charts, and an AI-powered insights engine that predicts your monthly electricity bill based on your local state tariffs.

---

## 🚀 Features
- **Real-time Monitoring:** Tracks Voltage (V), Current (A), Power (W), Energy (kWh), Frequency (Hz), and Power Factor dynamically.
- **AI Bill Prediction:** Extrapolates current usage patterns to predict monthly electricity costs (configurable for different Indian state tariffs).
- **Efficiency Score:** Calculates a real-time health/efficiency score based on the grid's Power Factor.
- **Smart Alerts:** Automatically generates alerts for high peak consumption and voltage fluctuations.
- **Export & Reporting:** One-click generation of `.csv` telemetry data and formatted text reports for academic presentation.
- **Responsive Design:** 100% fluid grid that automatically scales across ultra-wide monitors, tablets, and smartphones.

---

## 🛠️ Tech Stack
- **Frontend Framework:** React (Vite)
- **Styling:** TailwindCSS v4 + CSS Variables
- **Animations:** Framer Motion
- **Charting:** Recharts (Customized for dark industrial aesthetics)
- **API Client:** Axios
- **IoT Backend:** Blynk Cloud API

---

## ⚙️ Hardware Integration (Blynk Setup)
To connect this dashboard to your ESP32/NodeMCU, you need to push sensor data to the following **Virtual Pins** in your Blynk project:

| Parameter | Virtual Pin | Unit |
| :--- | :--- | :--- |
| **Voltage** | `V0` | V |
| **Current** | `V1` | A |
| **Power** | `V2` | W |
| **Energy** | `V3` | kWh |
| **Frequency** | `V4` | Hz |
| **Power Factor** | `V5` | - |

---

## 💻 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Akshayahlawat21/iotsem8-dashboard-.git
   cd iotsem8-dashboard-
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure your API Token:**
   Open `src/config.js` and paste your Blynk Auth Token:
   ```javascript
   export const CONFIG = {
     BLYNK_TOKEN: 'YOUR_TOKEN_HERE',
     BLYNK_BASE_URL: 'https://blr1.blynk.cloud/external/api',
     UNIT_COST_INR: 7.5, // Change this to your state's per-unit electricity rate
   };
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 👨‍💻 Developer
Developed by **Akshay Ahlawat** for 8th Semester Major Project.
