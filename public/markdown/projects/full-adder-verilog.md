# 1-Bit Full Adder (Verilog-2001)

Compare dataflow and structural gate-level 1-bit Full Adder RTL implementations side-by-side against an exhaustive 8-vector golden reference in Verilog-2001.

[GitHub](https://github.com/Ritabrata777/full-adder-verilog)

## Problem

Learning and verifying combinational digital logic requires seeing how behavioral/dataflow equations map cleanly to gate-level primitives with reproducible, self-checking verification.

Digital design students and RTL learners practicing clean testbench separation and exhaustive truth-table verification.

## What I built

Dual Verilog-2001 1-bit Full Adder designs paired with an exhaustive `8 / 8` truth-table testbench and VCD waveform setup.

- **Dataflow RTL (`rtl/full_adder.v`)** implementing `SUM` and `COUT` using continuous `assign` boolean expressions.
- **Structural Gate-Level RTL (`rtl/full_adder_structural.v`)** instantiating explicit built-in logic gate primitives.
- Side-by-side exhaustive testbench verifying all `2³ = 8` input combinations against an independent arithmetic golden reference with `PASS`/`FAIL` reporting.

## Architecture & implementation

- **RTL Separation** · Keeps synthesizable dataflow and structural gate-level modules strictly isolated from simulation-only testbench code.
- **Waveform & Verification** · Simulated via Icarus Verilog and inspected with GTKWave using generated VCD timing dumps across all 8 input states.

## Challenges & tradeoffs

- **Dataflow conciseness vs. gate-level transparency** · Providing both modeling styles shows how continuous `assign` expressions correspond directly to primitive gates while verifying functional equivalence on every input vector.

## Stack

- **HDL & Modeling** · Verilog-2001 (IEEE 1364-2001), Dataflow (`assign`) & Structural Gate-Level RTL
- **Verification & EDA** · Icarus Verilog, GTKWave, VCD waveforms (`8/8` exhaustive vectors)
