# 8-Bit Combinational ALU

Execute 8 CPU datapath operations (`ADD`, `SUB`, `AND`, `OR`, `XOR`, `SLL`, `SRL`, `SLT`) in a latch-free Verilog-2001 combinational ALU with full status flags.

[GitHub](https://github.com/Ritabrata777/8-Bit-Combinational-ALU-)

## Problem

Incomplete sensitivity lists or missing default assignments in combinational HDL quickly infer unintended latches during synthesis and leak spurious carry/overflow flags on logic operations.

Digital design engineers and students building verifiable CPU datapath blocks in Verilog-2001.

## What I built

A clean, synthesizable, latch-free 8-bit combinational ALU (`ALU_OP [2:0]`) verified across `28` directed boundary cases and `1,000` seeded random test vectors.

- Full 8-operation opcode set: arithmetic (`ADD`, `SUB`), bitwise logic (`AND`, `OR`, `XOR`), logical shifts (`SLL`, `SRL`), and signed comparison (`SLT`).
- Status flag outputs: `ZERO`, `NEGATIVE`, `CARRY`, and signed `OVERFLOW`.
- Pre-assigned defaults and explicit `default:` case branch inside `always @(*)` guaranteeing strictly combinational synthesis with zero inferred latches.
- Self-checking testbench (`testbench/tb_alu_8bit.v`) tracking per-opcode execution across `1,028` directed and randomized vectors.

## Architecture & implementation

- **RTL** · IEEE 1364-2001 Verilog (`always @(*)`) decoding the 3-bit `ALU_OP` control bus into arithmetic, shift, logic, and comparison paths.
- **Flag Gating & Verification** · `CARRY` and signed `OVERFLOW` are gated cleanly to `0` on non-arithmetic operations and checked in Icarus Verilog + GTKWave against a golden reference.

## Challenges & tradeoffs

- **Flag purity vs. shared datapath** · Gating `CARRY` and `OVERFLOW` on logic/shift/SLT opcodes prevents stale arithmetic status from misleading downstream branch logic.
- **Simulation scope** · Repository delivers complete RTL, testbench, and simulation scripts for local Icarus Verilog / GTKWave runs without claiming post-synthesis hardware timing.

## Stack

- **HDL & Architecture** · Verilog-2001 (IEEE 1364-2001), Combinational `always @(*)` ALU, CPU Status Flags
- **Verification & EDA** · Icarus Verilog, GTKWave, `tb_alu_8bit.v`
