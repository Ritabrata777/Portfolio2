# RIFFVORA

Dual-effect guitar pedal board combining an analog soft-clipping distortion stage and a PT2399 delay with independent true-bypass footswitches on a single through-hole PCB.

[GitHub](https://github.com/Ritabrata777/RIFFVORA)

## Problem

Running distortion and delay pedals separately adds patch cables, extra power leads, and enclosure clutter on compact pedalboards.

Guitarists and analog audio DIY builders wanting one serviceable, through-hole dual-effect pedal with independent true bypass.

## What I built

A complete **Revision A1** through-hole PCB and enclosure design in KiCad `10.0.8` passing zero ERC, DRC, and schematic-parity checks.

- Single-board layout integrating an analog soft-clipping distortion circuit on the left, central power conditioning (`9 V DC` center-negative with `D1` reverse-polarity protection), and a `PT2399` delay stage on the right.
- Two independent true-bypass footswitches (`FS1`, `FS2`) enabling either effect solo, stacked distortion-into-delay, or unpowered straight bypass.
- Full manufacturing package with `82` BOM parts (`BOM.csv`), Gerbers/drills (`Fabrication/`), 1:1 `180 × 140 × 66 mm` `Enclosure.pdf` template, `Wiring.pdf`, `Assembly.md`, and `Validation.md`.

## Architecture & implementation

- **Signal Chain & Bypass** · `J11` (`6.35 mm` mono input) feeds `FS1` into the distortion stage and `FS2` into the `PT2399` delay before exiting `J12`, with flying-lead pads (`J1–J10`) wiring panel potentiometers (`RV1` 500 kΩ GAIN, etc.) and status LEDs (`D4`, `D5`).
- **Verification & Design Rules** · KiCad `10.0.8` verified zero ERC errors, zero DRC violations, zero unconnected pads, and simulated clipping/filter stages prior to physical assembly.

## Challenges & tradeoffs

- **Through-hole serviceability vs. board footprint** · Choosing through-hole parts (`82` components) makes hand-soldering and IC socketing easy for builders while requiring a `180 × 140 × 66 mm` enclosure.
- **Mixed analog + digital delay ground hygiene** · Separating distortion, power, and `PT2399` delay sections spatially across the board helps prepare for noise and headroom bench validation (`Validation.md`).

## Stack

- **EDA & Documentation** · KiCad 10.0.8, Gerbers/Drills, `BOM.csv`, `Enclosure.pdf`, `Validation.md`
- **Circuitry** · Analog soft-clipping distortion, PT2399 delay, Dual true-bypass switching, 9 V DC center-negative
