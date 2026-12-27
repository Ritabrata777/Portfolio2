# CutPilot AI

Upload raw footage from Premiere Pro to Gemini, detect silences, repeats, and viral moments, and assemble a non-destructive AutoCut sequence via ExtendScript.

[GitHub](https://github.com/Ritabrata777)

## Problem

Reviewing raw talking-head and long-form footage to cut dead air, repeated takes, and highlight hooks is tedious manual timeline work.

Video editors working inside Premiere Pro who want a fast rough-cut sequence assembled automatically without altering their original clips.

## What I built

A Premiere Pro CEP 11 assistant panel that analyzes uploaded clips with Gemini and generates a clean new sequence.

- Clip upload integration using the Gemini Files API directly from the Premiere panel.
- Automated pass marking silences, repeated takes, and high-engagement viral moments.
- ExtendScript JSX sequence builder generating a fresh, non-destructive AutoCut timeline.
- PowerShell installer helper for deploying the CEP 11 panel cleanly.

## Architecture & implementation

- **Panel** · Adobe CEP 11 HTML/JavaScript/CSS extension hosted inside Premiere Pro.
- **Analysis & Assembly** · Clips upload through the Gemini Files API to extract timestamped edit decisions, which ExtendScript converts into cuts on a newly created Premiere sequence.

## Challenges & tradeoffs

- **Destructive timeline edits vs. editor trust** · Modifying an editor's active timeline directly risks overwriting work; generating a separate new sequence keeps every rough cut reversible and easy to refine.
- **Large clip uploads vs. fast turnaround** · Delegating multimodal clip inspection to the Gemini Files API avoids heavy local transcription/vision pipelines inside the lightweight CEP sandbox.

## Stack

- **Host & Panel** · Adobe Premiere Pro, CEP 11, ExtendScript JSX, JavaScript, CSS
- **AI & Setup** · Gemini Files API, PowerShell installer
