# Gemini Animator

Describe an After Effects motion sequence in text, validate a strict JSON action plan from Gemini, and build comps, layers, and keyframes automatically.

[GitHub](https://github.com/Ritabrata777)

## Problem

Setting up repetitive promo bumpers, text reveals, nulls, cameras, and keyframe easing in After Effects eats up production time on routine motion tasks.

Motion designers and video editors who want an instant starting composition from a natural-language prompt without leaving After Effects.

## What I built

An After Effects tool available as both a dockable ScriptUI panel and a signed CEP extension backed by Gemini 2.5 Flash.

- Three composition modes: `Auto`, `Edit Active Comp`, and `Create New Comp`.
- Prompt-to-JSON workflow sending motion instructions to Gemini 2.5 Flash and receiving a strict JSON action plan.
- Plan validator checking generated actions with safe log warnings before touching the project timeline.
- Automated ExtendScript builder creating comps, text, solids, nulls, cameras, and built-in presets (`fadeUp`, `slideLeft`, `pop`, `drift`, `pulse`).

## Architecture & implementation

- **Panels & Packaging** · Dual delivery via an ExtendScript JSX ScriptUI panel and a CEP HTML/JS extension packaged as a signed ZXP with a PowerShell install helper.
- **AI & Validation** · Node.js / CEP client calls Gemini 2.5 Flash for structured action plans and validates layer/property schema before ExtendScript executes comp edits.

## Challenges & tradeoffs

- **Hallucinated After Effects APIs vs. strict plans** · Asking an LLM to write raw ExtendScript frequently breaks on AE property matchNames and undo groups; constraining Gemini to a validated JSON action schema with predefined motion presets keeps execution reliable.
- **ScriptUI vs. CEP installation** · Shipping both a lightweight JSX script and a full CEP ZXP extension accommodates editors on locked-down workstations as well as full panel workflows.

## Stack

- **Host & Scripting** · Adobe After Effects, ExtendScript JSX, ScriptUI, CEP (Signed ZXP)
- **AI & Tooling** · Gemini 2.5 Flash, JavaScript, Node.js, PowerShell
