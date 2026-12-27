# TARS

Connect an ESP8266 microcontroller over Wi-Fi to pull live weather, generate conversational replies with Gemini, and animate expressions on an OLED screen.

[GitHub](https://github.com/Ritabrata777)

## Problem

Embedded AI projects often remain invisible background services instead of interactive physical companions you can talk to on a desk.

Makers and embedded AI enthusiasts looking for a compact, expressive microcontroller build that combines live data with conversational personality.

## What I built

A desk-sized conversational robot powered by an `ESP8266`, an OLED display, and the Gemini API.

- Wi-Fi connectivity on `ESP8266` fetching live weather data alongside user prompts.
- Gemini API integration generating short, personality-driven conversational replies.
- Arduino-timed OLED renderer displaying animated faces, dialogue text, and live status.

## Architecture & implementation

- **Microcontroller & Display** · `ESP8266` running Arduino firmware drives the OLED screen with timed facial expressions and scrolling text.
- **Cloud Intelligence** · Wi-Fi client queries weather endpoints and the Gemini API for concise responses sized for the tiny display.

## Challenges & tradeoffs

- **Tiny OLED viewport vs. LLM verbosity** · Long model replies overflow small screens; prompting Gemini for short, personality-matched replies keeps text legible alongside face animations.
- **MCU memory limits** · Offloading conversational generation to the Gemini API lets an inexpensive `ESP8266` act as an expressive AI terminal without local model weight constraints.

## Stack

- **Hardware & Firmware** · ESP8266, OLED display, Arduino firmware
- **AI & Services** · Gemini API, Wi-Fi weather feed
