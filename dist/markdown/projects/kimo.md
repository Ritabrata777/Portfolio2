# Kimo

Two-board ESP32-S3 pocket music player hardware prototype featuring a microSD audio path, TI TAD5212 stereo DAC/driver, OLED front panel, and rotary volume wheel.

[GitHub](https://github.com/Ritabrata777/Kimo)

## Problem

Off-the-shelf microcontroller audio breakouts often scatter buttons, display headers, power management, and headphone amplification across messy jumper wires.

Hardware engineers and DIY audio builders designing a compact, serviceable handheld FLAC/WAV player around the ESP32-S3.

## What I built

A routed **Revision B1** dual-board hardware design in KiCad `10.0.8` with full schematics, assembly drawings, BOMs, and an ESP-IDF firmware plan.

- **Main Board (4-layer PCB)** housing the `ESP32-S3-MINI-1-N4R2`, microSD SPI slot, `TI TAD5212` I²S DAC + headphone amplifier, AC-coupled `3.5 mm` TRS jack, `BQ24074` USB-C charger/power path, and right-edge volume wheel.
- **Front Panel (2-layer PCB)** carrying a `3.3 V` I²C `0.96-inch SSD1306` OLED header and four active-low playback buttons (`Previous`, `Play/Select`, `Next`, `Back/Home`).
- Mechanical `60 × 96 mm` stacked envelope with M2 spacers (`14 mm` board gap) and pin-mapped inter-board headers (`J4`, `J6`, `J7`).
- Complete design package including schematics, assembly PDFs, BOMs, electrical review (`docs/Electrical.md`), firmware plan (`docs/Firmware.md`), and UI mockup (`docs/OLED.svg`).

## Architecture & implementation

- **Audio & Storage Path** · `ESP32-S3-MINI-1-N4R2` streams WAV/FLAC audio from microSD over SPI and outputs stereo I²S to the `TI TAD5212` DAC/headphone driver through AC-coupled outputs.
- **PCB & Power** · KiCad `10.0.8` 4-layer main board and 2-layer panel connected via `J4` (`GND, 3V3, SCL, SDA`), `J6` (`Previous, Play, Next, GND`), and `J7` (`Home, GND`), powered over USB-C (`BQ24074`).

## Challenges & tradeoffs

- **Split-board modularity vs. connector stack height** · Separating the user controls onto a 2-layer panel keeps the front layout clean and swappable, at the cost of a `17.2 mm` bare stack height across `14 mm` M2 spacers.
- **AC-coupled headphone output vs. low-impedance bass** · Documented output coupling-capacitor sizing tradeoffs for low-impedance earphones in `docs/Electrical.md` while flagging B1 for hardware bench validation before fabrication.

## Stack

- **EDA & Hardware** · KiCad 10.0.8 (4-layer + 2-layer PCBs), ESP32-S3-MINI-1-N4R2, TI TAD5212, BQ24074, SSD1306 OLED
- **Planned Firmware** · ESP-IDF (SPI microSD, I²S WAV/FLAC playback, `controls.h`)
