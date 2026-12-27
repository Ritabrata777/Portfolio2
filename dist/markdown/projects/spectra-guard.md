# Spectra Guard

Simulate free-space optical link disturbances, estimate pointing error with an EKF, drive a PID gimbal loop, and stream live telemetry to a web console.

[GitHub](https://github.com/Ritabrata777/Spectra-Guard)

## Problem

A laser communication link mounted on a moving platform experiences vibration, drift, and atmospheric scintillation that break alignment.

Optical link engineers and SIH ISRO evaluators (built by Team Incu3bit) testing how estimation and closed-loop control maintain pointing, acquisition, and tracking (PAT).

## What I built

A real-time PAT simulation and interactive control console linking a Python physics engine to a Next.js telemetry UI.

- Physics simulator generating platform vibration, atmospheric turbulence, and noisy optical sensor frames.
- Extended Kalman Filter (EKF) estimating true pointing error from noisy sensor observations.
- PID controller computing gimbal corrections to pull the beam back on target.
- FastAPI WebSocket stream pushing JPEG sensor frames and JSON state to a live console with plots and real-time EKF/PID tuning sliders.

## Architecture & implementation

- **Simulation & Control** · Python engine using NumPy and OpenCV for turbulence/vibration modeling, EKF state estimation, and PID actuation.
- **Streaming API** · FastAPI streams binary/encoded JPEG frames alongside structured JSON loop state over WebSocket.
- **Console UI** · Next.js 14, React 18, Zustand, Framer Motion, and Tailwind render live telemetry plots and interactive gain controls.

## Challenges & tradeoffs

- **Live tuning vs. frame rate** · Sending both sensor frames and control state over WebSocket can bottleneck the UI; encoding compact JPEG frames and decoupling Zustand plot updates keeps telemetry responsive while tuning gains live.
- **Noise rejection vs. lag** · Over-damping the EKF smooths jitter but delays response during sudden platform motion; exposing EKF and PID parameters in the UI lets operators observe the stability tradeoff directly.

## Stack

- **Simulation & Backend** · Python, FastAPI, WebSocket, NumPy, OpenCV, EKF, PID
- **Frontend** · Next.js 14, React 18, Zustand, Framer Motion, Tailwind CSS
