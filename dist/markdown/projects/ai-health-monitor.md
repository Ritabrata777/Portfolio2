# AI-Powered Health Monitor (AURA)

Assistive smart-glasses and health-monitoring platform linking Raspberry Pi 5 / ESP32-S3 wearables to a FastAPI WebSocket backend and Next.js 15 dashboards.

[GitHub](https://github.com/Ritabrata777/AURA) · [Mobile App](https://github.com/Ritabrata777/AURA-MOBILE)

## Problem

Visually impaired users and people needing continuous assistive monitoring often rely on disconnected single-purpose wearables without unified caregiver alerts or live location context.

Users, caregivers, and administrators who need real-time surroundings awareness, vital/telemetry tracking, and one-press SOS alerts across hardware and web dashboards.

## What I built

A full-stack wearable assistive system spanning device agent/firmware, FastAPI ingestion, and role-based Next.js dashboards (source in `aur/`).

- Raspberry Pi 5 device-agent (`aur/device-agent`) handling camera, microphone, GPS, SOS button, buzzer, and haptic vibration.
- FastAPI backend (`aur/backend`) exposing `/device/register`, `/device/telemetry`, and `/alerts/create` with JWT auth, MongoDB Atlas, Gemini hooks, and WebSocket broadcasts.
- Next.js 15 control center (`aur/frontend`) with dedicated user, caregiver, and admin views for live tracking and SOS handling.
- Polished simulation fallbacks whenever MongoDB Atlas, Gemini, Maps, or physical hardware are unavailable during demos.

## Architecture & implementation

- **Telemetry Flow** · Glasses hardware (`Pi agent` today, `ESP32-S3` firmware path) sends registration, `4-5s` telemetry, and SOS alerts to FastAPI, which persists state and broadcasts live updates over WebSocket.
- **Hardware & ESP32 Migration (`aur/yup.md`)** · ESP32-S3 migration stages Wi-Fi registration, `4-5s` telemetry, SOS (`GPIO4`), buzzer (`GPIO5`), vibration (`GPIO6`), and UART GPS before layering camera/AI in phase two.
- **Pin Mapping (`pins.txt`)** · Core ESP32 prototype wiring for OLED (`GPIO21`/`GPIO22`), MAX30102 (`GPIO21`/`GPIO22`/`GPIO34`), MLX90614 (`GPIO21`/`GPIO22`), AD8232 ECG (`GPIO36`), piezo (`GPIO17`), buttons (`GPIO32`/`GPIO33`), and buzzer (`GPIO13`).

| Function | ESP32 pin |
|---|---:|
| Piezo heartbeat digital output | GPIO17 |
| OLED SDA | GPIO22 |
| OLED SCL | GPIO21 |
| MAX30102 SDA | GPIO22 |
| MAX30102 SCL | GPIO21 |
| MAX30102 interrupt | GPIO34 |
| MLX90614 SDA | GPIO22 |
| MLX90614 SCL | GPIO21 |
| AD8232 ECG output | GPIO36 |
| Button UP | GPIO33 |
| Button SELECT | GPIO32 |
| Buzzer | GPIO13 |
| Status LED | GPIO2 |
| 3.3 V supply | 3V3 |
| Ground | GND |

## Challenges & tradeoffs

- **Pi 5 capability vs. ESP32-S3 power** · Raspberry Pi 5 handles camera and local AI easily in prototypes, whereas migrating to ESP32-S3 prioritizes battery life and compact form factor by stabilizing telemetry and SOS before camera streaming.
- **Demo reliability without hardware/keys** · Hardware or external API outages break live evaluations; keeping deterministic simulation fallbacks keeps user, caregiver, and admin dashboards testable anywhere.

## Stack

- **Frontend** · Next.js 15, WebSockets
- **Backend** · FastAPI, JWT, MongoDB Atlas, Gemini hooks
- **Hardware** · Raspberry Pi 5 (`aur/device-agent`), ESP32 / ESP32-S3, MAX30102, MLX90614, AD8232, GPS, OLED
