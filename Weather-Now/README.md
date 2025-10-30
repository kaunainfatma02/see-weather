# 🌦️ Weather Now App

A simple, responsive web app that displays current weather information for any city using the **Open-Meteo API**.

---

## 🧠 User Story

**User:** Jamie (Outdoor Enthusiast)  
**Need:** Jamie wants to quickly check the current weather conditions for any city before heading outdoors.

---

## 🚀 Features

- 🌍 Search weather by city name
- 🌡️ Displays temperature (°C) and wind speed (km/h)
- ⚠️ Handles errors for invalid or empty city names
- 📱 Responsive and mobile-friendly
- 💨 Built using **React + TypeScript + Tailwind CSS**

---

## ⚙️ Tech Stack

- **Framework:** React (Vite + TypeScript)
- **Styling:** Tailwind CSS
- **API:** [Open-Meteo API](https://open-meteo.com/)
- **Deployment:** CodeSandbox

---

## 🔗 Live Demo

👉 [Click here to view the deployed app](https://t69cj9.csb.app/)

---

## 🧩 How It Works

1. The user enters a city name.
2. The app fetches its coordinates from the **Open-Meteo Geocoding API**.
3. It then fetches current weather data (temperature, windspeed, condition).
4. The results are displayed neatly on screen with real-time data.

---

## 🧰 Folder Structure

src/
├── App.tsx # Main UI and logic
├── index.css # Tailwind setup
├── main.tsx # App entry point
├── vite-env.d.ts # TypeScript config

✨ Created by Kaunain Fatma.
