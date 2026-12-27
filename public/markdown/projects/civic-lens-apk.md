# CivicLens for Android

Mobile Android APK companion connecting citizens to the live CivicLens service for reporting issues, supporting neighbor reports, and tracking ward repairs.

[GitHub](https://github.com/Ritabrata777/Civic-Lens-apk) · [Live Web Service](https://civic-lens-beige.vercel.app/)

## Problem

Filing photo-backed civic complaints or sending SOS reports while walking past broken infrastructure is clunky in mobile browser tabs without an installed app shell.

Citizens on Android phones (`8.0+`, ARM64 `arm64-v8a`) who want dedicated mobile access to the live CivicLens reporting and tracking platform.

## What I built

A packaged Android application (`in.civiclens.app`, v`1.0.0`) built against the live CivicLens backend with verified SHA-256 APK distribution.

- Dedicated Android wrapper (`arm64-v8a`, Android API `26+`) providing `Home`, `Square`, and reporting workflows on mobile.
- Live connection to `civic-lens-beige.vercel.app` so submitted reports and SOS alerts route directly to the active service.
- Independent mobile session handling and published SHA-256 checksum verification for direct APK downloads.

## Architecture & implementation

- **Android Shell** · Java Android container (`in.civiclens.app`) backed by Android System WebView targeting `arm64-v8a` devices on Android `8.0+` (API `26+`).
- **Distribution & Integrity** · Debug-signed `CivicLens.apk` hosted with an explicit SHA-256 checksum (`4AAFA2AB0900117CC4494AAD1384C31D55617BBFB842FEFED28F4ADC189BD1A3`) for user verification prior to install.

## Challenges & tradeoffs

- **ARM64 APK size vs. legacy 32-bit/x86 support** · Targeting `arm64-v8a` (API `26+`) keeps the package lean for modern phones while explicitly scoping out 32-bit phones and x86 emulators.
- **Session isolation** · Keeping app session state independent of the system browser ensures reliable sign-in persistence inside the WebView container.

## Stack

- **Mobile** · Java, Android SDK (API 26+, `arm64-v8a`), Android System WebView
- **Service** · Live CivicLens backend (`civic-lens-beige.vercel.app`)
