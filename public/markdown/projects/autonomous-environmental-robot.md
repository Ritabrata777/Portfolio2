# Autonomous Environmental Robot

Patrol sites autonomously on an ESP32-CAM rover while logging geotagged MQ-135 air-quality readings and camera frames in real time.

[GitHub](https://github.com/Ritabrata777)

## Problem

Manual air-quality and site surveys are slow and cover only static spots, leaving spatial pollution spikes across a yard or facility unmapped.

Environmental monitoring teams and robotics builders who need continuous, geotagged air and visual telemetry from a self-navigating rover.

## What I built

An autonomous sensing rover combining obstacle avoidance, air-quality measurement, GPS tagging, and live telemetry streaming.

- Autonomous patrol loop using motor drivers and obstacle-avoidance logic to navigate without manual steering.
- Synchronized sensing combining `MQ-135` air-quality readings, `Neo-6M` GPS coordinates, and `ESP32-CAM` photo captures.
- Live telemetry stream backing spatial air-quality mapping.

## Architecture & implementation

- **Mobility & Vision** · `ESP32-CAM` drives the patrol and obstacle-avoidance loop through motor drivers while capturing visual frames.
- **Geotagged Telemetry** · `MQ-135` gas readings are paired with `Neo-6M` GPS fixes and streamed back for live mapping.

## Challenges & tradeoffs

- **Compact compute vs. rich sensing** · Running navigation, camera capture, GPS parsing, and gas sampling on one `ESP32-CAM` board keeps BOM low and field-ready, requiring tight loop scheduling so telemetry stays current.
- **Static points vs. mobile coverage** · Coupling avoidance logic with `Neo-6M` tags turns a single sensor node into a continuous spatial survey tool.

## Stack

- **Controller & Sensors** · ESP32-CAM, Neo-6M GPS, MQ-135 air-quality sensor
- **Actuation** · Motor drivers, obstacle-avoidance firmware
