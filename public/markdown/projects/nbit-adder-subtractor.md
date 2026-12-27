# Parameterized N-Bit Adder / Subtractor

Perform binary addition and two's complement subtraction over a single shared ripple-carry datapath parameterized for 4, 8, 16, and 32-bit widths in Verilog-2001.

[GitHub](https://github.com/Ritabrata777/Parameterized-N-Bit-Adder-Subtractor)

## Problem

Maintaining separate adder and subtractor datapaths doubles combinational area, while naive flag logic blurs unsigned carry/borrow with signed two's complement overflow.

RTL designers and digital-logic students needing a reusable parameterized arithmetic block verified across multiple bit widths.

## What I built

A parameterized Verilog-2001 Adder/Subtractor (`WIDTH = 8` default) passing `988 / 988` simulation vectors across 4-, 8-, 16-, and 32-bit configurations.

- Single shared ripple-carry chain computing `A + B` (`SUB = 0`) and two's complement `A - B` (`SUB = 1`) via controlled input inversion.
- Distinct status flag outputs separating unsigned `COUT`, subtraction `BORROW`, signed `OVERFLOW`, `ZERO`, and `NEGATIVE`.
- Self-checking verification suite testing `12` arithmetic and boundary categories across exhaustive 4-bit and randomized 8/16/32-bit runs against an independent golden model.

## Architecture & implementation

- **Shared Datapath** · Parameterized `WIDTH` Verilog-2001 RTL XOR-inverting `B` with `SUB` and feeding `SUB` into the carry-in of a unified ripple-carry chain.
- **Verification** · Automated testbench running in Icarus Verilog `12.0` + GTKWave confirming `988/988` vector matches across `WIDTH = 4, 8, 16, 32`.

## Challenges & tradeoffs

- **Unsigned borrow vs. signed overflow** · Separating `COUT`, `BORROW`, and two's complement `OVERFLOW` avoids ambiguity when downstream logic mixes signed and unsigned comparisons.
- **Ripple-carry simplicity vs. wide-bit delay** · Using a shared ripple-carry structure keeps parameterization compact and readable across widths, scoped to functional RTL simulation rather than physical STA timing.

## Stack

- **HDL & Architecture** · Verilog-2001 (IEEE 1364-2001), Parameterized Ripple-Carry Adder/Subtractor (`4/8/16/32-bit`)
- **Verification & EDA** · Icarus Verilog 12.0, GTKWave (`988/988` vectors passed)
