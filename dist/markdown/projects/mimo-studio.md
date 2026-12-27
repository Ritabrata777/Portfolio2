# Mimo Studio

Describe a circuit in plain language, generate a typed engineering plan and BOM, preview the schematic natively, and export KiCad-compatible files.

[GitHub](https://github.com/Ritabrata777)

## Problem

Starting a hardware schematic from a blank canvas requires manually translating system intent into block diagrams, part selections, and net connections before layout can even begin.

Hardware engineers and makers who want to go from circuit requirements and parts on hand to an editable schematic and BOM quickly.

## What I built

A native Rust desktop schematic studio with an AI planning loop, typed schematic representation, and KiCad export.

- Prompt-driven workflow capturing circuit goals, constraints, and available parts.
- Structured AI planning step that proposes functional blocks and component choices.
- Native `egui` / `eframe` canvas rendering the generated schematic proposal alongside a typed BOM with sourcing hints.
- Local workspace supporting reusable circuit blocks and one-click KiCad-compatible export for layout and fabrication.

## Architecture & implementation

- **Native UI** · Rust `1.88` desktop canvas built with `egui 0.29` / `eframe` for responsive schematic inspection without browser overhead.
- **Core & Backend** · Shared `schematic-core` crate paired with an Axum backend and Postgres persistence layer.
- **Parts & Export** · MCP component catalog supplies part metadata into the typed BOM, and the exporter emits KiCad-compatible files directly from the typed schematic model.

## Challenges & tradeoffs

- **Freeform AI text vs. valid schematics** · Unstructured LLM output breaks netlists and pin mappings; constraining proposals into typed `schematic-core` structures ensures every generated block can be rendered and exported to KiCad.
- **Native canvas vs. web UI** · Building in `egui` trades browser CSS convenience for snappy pan/zoom rendering and tight type sharing with the Rust core crates.

## Stack

- **Desktop & Core** · Rust 1.88, egui 0.29, eframe, `schematic-core`
- **Backend & Data** · Axum, Postgres, MCP catalog
- **EDA Output** · KiCad-compatible export
