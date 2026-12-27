# Indigenous ITMS Prototype

Filter high-speed rail vibration at `222 Hz`, segment track defects, and serve live geometry telemetry through a FastAPI pipeline with a Raspberry Pi field variant.

[GitHub](https://github.com/Ritabrata777)

## Problem

At `200 km/h`, a train moves `0.25 m` per frame and heavy bogie vibration masks true rail geometry and surface defects.

Rail maintenance and inspection teams (built for SIH25020) who need a contactless monitoring pipeline that stays stable under motion and adapts to low-cost trolley demos.

## What I built

A `222 Hz` track-monitoring prototype combining sensor simulation, Kalman filtering, defect segmentation, and live REST telemetry.

- Synchronized synthetic rig simulating camera profile, SWIR LiDAR, IMU vibration, GNSS RTK, and wheel encoder on a shared clock.
- Extended Kalman Filter (EKF) smoothing gauge, cross-level, alignment, and vertical profile estimates.
- Defect segmenter flagging rail-head, fastening, sleeper, ballast, and crack events with a YOLO integration path.
- FastAPI service exposing `/health`, `/telemetry/latest`, and history endpoints, plus a CLI and a low-cost Raspberry Pi trolley rig.

## Architecture & implementation

- **Pipeline & Filtering** · Python `3.11` and NumPy run the `222 Hz` ingestion loop and EKF denoising over multi-sensor geometry channels.
- **API** · FastAPI and Uvicorn serve latest readings, health checks, and telemetry history for downstream dashboards.
- **Field Variant** · Raspberry Pi setup streams camera, 2D LiDAR, GPS, and `ICM-20948` IMU data to remote compute for physical trolley demonstrations.

## Challenges & tradeoffs

- **Vibration noise vs. responsiveness** · Aggressive smoothing hides real track anomalies while raw readings drift; tuning the EKF against wheel-encoder and IMU inputs stabilizes geometry metrics at `222 Hz` without dropping sharp defects.
- **Full-rig fidelity vs. lab portability** · Pairing the synchronized synthetic rig with a low-cost Raspberry Pi + 2D LiDAR variant keeps the software pipeline testable even without full-scale SWIR hardware.

## Stack

- **Backend & Compute** · Python 3.11, FastAPI, Uvicorn, NumPy, EKF, YOLO path
- **Trolley Hardware** · Raspberry Pi, Camera, 2D LiDAR, GPS, ICM-20948 IMU
