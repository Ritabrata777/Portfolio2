# Fall Direction Detection

Run an on-device TinyML classifier on ESP32 IMU data to detect falls with low latency and classify forward, back, left, or right impact direction.

[GitHub](https://github.com/Ritabrata777/Fall-Detection-Machine-Learning)

## Problem

Generic fall alerts tell caregivers that a fall occurred but not the direction of impact, delaying triage for likely head, hip, or wrist injuries.

Caregivers and elderly-safety teams who need low-latency, direction-aware wearable fall notifications.

## What I built

A wearable ESP32 + IMU safety prototype running TinyML inference directly on the microcontroller.

- Continuous accelerometer and gyroscope sampling on an ESP32 wearable node.
- Python model-training pipeline producing a compact TinyML fall-direction classifier.
- On-device classification distinguishing `forward`, `back`, `left`, and `right` falls with instant IoT alert dispatch.

## Architecture & implementation

- **Edge Hardware** · ESP32 wired to an IMU sensor sampling motion axes continuously at the edge.
- **Training & Inference** · Python training pipeline prepares the TinyML model deployed to ESP32 for local inference, sending direction-tagged IoT alerts when a fall triggers.

## Challenges & tradeoffs

- **Cloud latency vs. on-device TinyML** · Streaming raw IMU frames to a server drains battery and stalls when Wi-Fi drops; running TinyML directly on the ESP32 keeps detection local and fast.
- **Daily motion vs. true falls** · Distinguishing sharp sitting or bending from directional falls requires tuning the training window and axis features around impact direction.

## Stack

- **Edge & Firmware** · ESP32, IMU (accelerometer + gyroscope), TinyML
- **Training & Alerts** · Python training pipeline, IoT alert triggers
