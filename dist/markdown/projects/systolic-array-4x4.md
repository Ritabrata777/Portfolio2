# 4×4 INT8 Systolic Array

Multiply signed `INT8` matrices into `INT32` accumulators (`C = A × B`) using a parameterized `N×N` output-stationary systolic array and control FSM in Verilog-2001.

[GitHub](https://github.com/Ritabrata777/4x4-INT8-Systolic-Array)

## Problem

Sequential single-MAC matrix multipliers bottleneck ML/DSP workloads on memory bandwidth and cycle count (`O(N³)` cycles), whereas flat combinational multipliers explode in area.

Hardware/ML-accelerator designers seeking a clean, FPGA-independent RTL systolic mesh with automated directed and randomized verification.

## What I built

A parameterized `N×N` output-stationary systolic array RTL implementation verified across `28` directed and randomized tests in Icarus Verilog.

- Output-stationary `N×N` Processing Element (PE) mesh streaming Matrix `A` left-to-right and Matrix `B` top-to-bottom while keeping `INT32` partial sums local inside each PE.
- Parameterized `N`, `DATA_W`, and `ACC_W` verified at both `4×4` and `8×8` configurations.
- Signed `INT8 × INT8 → INT32` MAC datapath supporting `-128` to `+127` extremes without accumulator overflow up to `N = 65,536`.
- Built-in control FSM and continuous-assign input skewing network latching inputs on `start`, clearing PE accumulators cleanly between back-to-back runs, and asserting `done` in `3N - 2` compute cycles.

## Architecture & implementation

- **Datapath & Control** · Synthesizable IEEE 1364-2001 Verilog pairing an FSM controller, staggered input skew network, and signed MAC PE grid.
- **Verification (`tb_systolic_top.v`)** · Runs `8` directed corner cases (positive, identity, zero, signed mixed, INT8 min/max extremes, back-to-back runs) plus `20` seeded randomized signed `INT8` tests, reporting speedup over a single-MAC baseline.

## Challenges & tradeoffs

- **Output-stationary vs. weight-stationary dataflow** · Keeping `INT32` accumulators stationary inside each PE eliminates draining partial sums across edges during compute, trading `N²` 32-bit local registers for simpler control and `3N - 2` cycle completion.
- **Clean back-to-back runs without global reset** · Adding FSM-driven PE accumulator clearing avoids requiring an external full-chip reset between consecutive matrix multiplications.

## Stack

- **HDL & Architecture** · Verilog-2001 (IEEE 1364-2001), Output-Stationary N×N Systolic Mesh, Signed INT8 → INT32 MAC, Control FSM
- **Verification & EDA** · Icarus Verilog, GTKWave, `tb_systolic_top.v` (28 tests)
