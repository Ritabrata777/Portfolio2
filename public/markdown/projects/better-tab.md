# BetterTab

Replace cluttered browser start pages with a calm Chrome Manifest V3 new-tab extension featuring an on-device 3D depth wallpaper engine and zero tracking.

[GitHub](https://github.com/Ritabrata777/Better-Tab)

## Problem

Every new browser tab opens into noisy news feeds, crowded shortcut tiles, or stark blank pages, while many tab extensions phone home with analytics.

Chrome users who want a quiet, customizable home screen with private local storage and depth-layered wallpapers.

## What I built

A Manifest V3 browser extension built in plain HTML, CSS, and JavaScript with instant startup and an optional local depth model.

- Built-in Dusk, Glen, Mist, and Mountains scenes with per-wallpaper clock positioning, auto-adaptive light/dark contrast, and Night mode.
- Custom 3D wallpaper engine using an optional `~27 MB` on-device depth model so custom photos place the clock naturally behind foreground subjects without uploading images.
- Separate Chill and Work modes with customizable clock typography, blur, search bar, and bottom app dock.
- Fully local persistence for settings and notes with zero accounts, servers, or telemetry.

## Architecture & implementation

- **Extension Core** · Chrome Manifest V3 built in vanilla HTML, CSS, and JavaScript with zero framework or build-step overhead for instant new-tab paint.
- **On-Device Depth Engine** · Runs depth estimation completely client-side in the browser (~27 MB optional model download) to generate foreground/background clock occlusion masks.

## Challenges & tradeoffs

- **Zero-build vanilla JS vs. framework DX** · Skipping bundlers and frameworks guarantees instantaneous tab loads, requiring clean modular vanilla JS for theme state, contrast calculation, and mode switching.
- **Local ~27 MB depth inference vs. cloud APIs** · Running depth estimation locally avoids sending personal photos to external servers while keeping the download strictly opt-in for users who upload custom wallpapers.

## Stack

- **Extension & UI** · Chrome Manifest V3, HTML, CSS, JavaScript
- **Depth Engine** · On-device client-side depth model
