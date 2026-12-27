# Asynchronous FIFO (Dual-Clock CDC)

Transfer multi-bit streams safely across independent asynchronous clock domains (`wclk` / `rclk`) using Gray-coded pointers and 2-flip-flop synchronizers in Verilog-2001.

[GitHub](https://github.com/Ritabrata777/Async-FIFO-CDC)

## Problem

Passing multi-bit binary counters directly between asynchronous clock domains causes setup/hold metastability and multi-bit skew, corrupting FIFO full/empty flags.

RTL and FPGA engineers implementing Clifford E. Cummings' (SNUG 2002) clock-domain crossing (CDC) architecture in clean, synthesizable Verilog-2001.

## What I built

A parameterized 5-module Asynchronous FIFO RTL design and self-checking dual-clock testbench (`16/16` checks passing).

- Clean 5-module separation: `sync_2ff`, `fifo_mem`, `wptr_full`, `rptr_empty`, and the `async_fifo` top wrapper.
- `ADDR_W + 1` bit Gray-code pointer conversion (`(bin >> 1) ^ bin`) ensuring at most 1 bit changes per clock edge across domains.
- Dedicated write-to-read and read-to-write 2-FF synchronizers producing pessimistic `wfull` and `rempty` flags with zero overflow or underflow.
- Parameterized `DATA_W` (default `8`) and `ADDR_W` (default `4` → `DEPTH = 16`, `ADDR_W >= 2`), verified in `tb_async_fifo.v` under non-harmonic clock ratios and multi-wrap rollover.

## Architecture & implementation

- **RTL Modules** · Synthesizable IEEE 1364-2001 Verilog isolating dual-port `fifo_mem` storage, `sync_2ff` pointer synchronizers, and independent `wptr_full` / `rptr_empty` comparison logic.
- **Verification** · Self-checking dual-clock testbench (`testbench/tb_async_fifo.v`) simulated in Icarus Verilog + GTKWave, continuously asserting single-bit Gray transitions across every edge.

## Challenges & tradeoffs

- **Pessimistic flags vs. zero corruption** · Because synchronized pointers lag by 2 destination clock cycles, `wfull` and `rempty` assert conservatively—trading an occasional cycle of extra latency for guaranteed zero overflow/underflow.
- **Power-of-two depth constraint** · Gray-code wrap symmetry requires `2^ADDR_W` depth (`ADDR_W >= 2`) so MSB rollover stays unit-distance across every boundary.

## Stack

- **HDL & Architecture** · Verilog-2001 (IEEE 1364-2001), Dual-Clock CDC, Gray-Code Pointers, 2-FF Synchronizers
- **Verification & EDA** · Icarus Verilog, GTKWave, Self-checking `tb_async_fifo.v`
