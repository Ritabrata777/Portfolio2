# Smart Irrigation System

Drive field water pumps dynamically from soil moisture and DHT readings instead of fixed timers, while retaining a manual override for testing.

[GitHub](https://github.com/Ritabrata777)

## Problem

Timer-based irrigation runs regardless of actual soil moisture or ambient humidity, wasting water after rain and under-watering crops during dry spells.

Small-scale farmers and agritech builders looking for a low-cost, demand-driven watering controller built from accessible components.

## What I built

An Arduino-based closed-loop irrigation controller combining sensor trend checks, relay pump actuation, and manual override.

- Continuous soil moisture and DHT ambient sensing reported to an Arduino controller.
- C++ firmware with an AI-ML decision layer comparing current thresholds against recent moisture trends.
- Relay-driven pump scheduling for precise watering durations with a manual override kept for field testing.

## Architecture & implementation

- **Sensing & Firmware** · C++ Arduino firmware reads soil moisture and DHT temperature/humidity sensors on a polling loop.
- **Decision & Actuation** · Threshold and trend logic triggers relay modules to run water pumps only when soil demand is confirmed, while preserving manual override control.

## Challenges & tradeoffs

- **Noisy soil probes vs. pump chatter** · Raw moisture readings fluctuate near thresholds; evaluating recent trends and timed pump durations prevents rapid relay cycling.
- **Automation vs. field safety** · Keeping an explicit manual override ensures operators can flush or shut off pumps immediately during maintenance and calibration.

## Stack

- **Firmware & Logic** · Arduino, C++, AI-ML decision layer
- **Hardware** · Soil moisture sensor, DHT sensor, Relay module, Water pump
