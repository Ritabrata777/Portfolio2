# Fan Speed Control

Continuously adjust fan PWM duty cycle from DHT11 ambient temperature readings using smooth closed-loop ATmega328P firmware.

[GitHub](https://github.com/Ritabrata777)

## Problem

Manual or fixed-speed fans waste electricity during cool periods and fail to respond when room temperature rises.

Embedded learners and builders needing a simple, quiet, self-regulating thermal control loop without external remotes or cloud dependencies.

## What I built

A closed-loop thermal fan controller written in C for the `ATmega328P` microcontroller.

- Ambient temperature polling from a `DHT11` sensor into `ATmega328P` firmware.
- Temperature-band mapping driving variable PWM duty cycles.
- Smooth duty-cycle ramping to avoid abrupt acoustic steps and save power.

## Architecture & implementation

- **Sensing & MCU** · `ATmega328P` reads ambient temperature from a `DHT11` sensor in C firmware.
- **Actuation** · Firmware maps measured temperature bands to PWM output, ramping duty smoothly across transitions.

## Challenges & tradeoffs

- **Stepped jumps vs. acoustic comfort** · Switching fan speed abruptly on boundary crossings creates audible hunting; ramping PWM duty smoothly keeps airflow quiet and stable.
- **Standalone reliability** · Keeping the entire loop on `ATmega328P` C firmware removes wireless dependencies and keeps hardware cost minimal.

## Stack

- **Microcontroller & Firmware** · ATmega328P, C firmware, PWM drive
- **Sensor** · DHT11 temperature sensor
