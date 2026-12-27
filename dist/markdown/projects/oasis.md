# O.A.S.I.S

Train a Dueling Double DQN + LSTM agent inside a 32-band POMDP RF simulator to intercept frequency-agile emitters faster than blind sweeps.

[GitHub](https://github.com/Ritabrata777)

## Problem

Fixed or blind spectrum sweeps waste dwell time when hunting frequency-hopping and intermittent emitters across crowded RF bands.

EW/communications researchers testing whether memory-based reinforcement learning can learn temporal emitter schedules under noisy detections.

## What I built

A custom RF spectrum-scheduling environment paired with a recurrent deep reinforcement learning agent.

- Custom 32-band POMDP RF environment (`rf_environment.py`) simulating `ScanningRadar`, `FrequencyAgile`, `Periodic`, and `CW` emitters with Neyman-Pearson detections.
- Compact 7-dimensional observation space with discrete `scan`, `dwell`, and `jump` actions.
- Dueling Double DQN agent (`agent.py`) equipped with an LSTM and sequence replay buffer to capture temporal hopping patterns.

## Architecture & implementation

- **Environment** · `rf_environment.py` (Python + NumPy) models multi-emitter hopping schedules, noise, and Neyman-Pearson detection probabilities across 32 channels.
- **Agent** · `agent.py` implements a PyTorch Dueling Double DQN with an LSTM backbone and sequence replay to separate state value from action advantage over time.

## Challenges & tradeoffs

- **Partial observability across 32 bands** · A single-step observation cannot tell whether a band went silent or hopped elsewhere; adding an LSTM with sequence replay lets the policy infer temporal schedules from past scans.
- **Scan breadth vs. dwell confidence** · Dwelling too long misses agile hops while jumping too fast lowers detection certainty; shaping the POMDP action space around explicit `scan`, `dwell`, and `jump` decisions exposes that tradeoff cleanly.

## Stack

- **ML & Simulation** · Python, PyTorch, NumPy
- **Architecture** · Dueling Double DQN + LSTM, Custom 32-band POMDP RF environment
