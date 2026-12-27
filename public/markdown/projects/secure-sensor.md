# Secure Sensor Pipeline

Encrypt ESP32 readings with hardware TRNG one-time pads (`mod-257`) and HMAC-SHA256 tags, then verify and plot live telemetry over FastAPI WebSockets.

[GitHub](https://github.com/Ritabrata777/HaloTrace)

## Problem

Unencrypted IoT packets sent over open networks can be sniffed, spoofed, or replayed to corrupt monitoring dashboards.

IoT and security engineers who want hardware-rooted packet encryption, replay protection, and live telemetry verification even without TLS-heavy stacks.

## What I built

An authenticated, encrypted sensor-to-dashboard pipeline with a built-in simulator mode for testing without hardware.

- ESP32 Arduino firmware drawing hardware randomness from `esp_random` TRNG.
- Payload encryption using one-time pad (`mod-257`) paired with `HMAC-SHA256` message authentication tags.
- FastAPI verifier validating HMAC signatures, rejecting replayed packets, and storing verified points.
- WebSocket Vanilla JS dashboard plotting live sensor values and historical trends, plus a hardware-free simulator mode.

## Architecture & implementation

- **Edge Security** · ESP32 firmware samples sensors, generates randomness via `esp_random`, applies OTP `mod-257` encryption, and signs packets with `HMAC-SHA256`.
- **Verification & Live UI** · FastAPI checks `HMAC-SHA256` and replay guards before broadcasting verified telemetry over WebSocket to the Vanilla JS dashboard.

## Challenges & tradeoffs

- **Lightweight MCU crypto vs. packet integrity** · Pairing OTP `mod-257` encryption with `HMAC-SHA256` and replay rejection achieves confidentiality and authenticity on constrained microcontrollers without heavy session overhead.
- **Testing without physical boards** · Including a simulator mode exercises the exact FastAPI HMAC verification and WebSocket plotting path when no ESP32 is attached.

## Stack

- **Firmware** · ESP32, Arduino firmware, `esp_random` TRNG, OTP `mod-257`, HMAC-SHA256
- **Backend & UI** · FastAPI, WebSocket, Vanilla JS
