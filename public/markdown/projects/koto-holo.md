# Koto Holo

Split group expenses with paise-exact math, net balances down to at most `n - 1` transfers, and generate pre-filled UPI payment links and QR codes on web and Android.

[Web Repo](https://github.com/Ritabrata777/koto-holo) · [Android/Tauri Repo](https://github.com/Ritabrata777/koto-holo-app) · [Live App](https://kotoholo.vercel.app/)

## Problem

Trip and roommate expense apps often force sign-ups, suffer from rupee rounding drift, or leave friends calculating manual UPI amounts across multiple transfers.

Friend groups and roommates in India who want link-based group sharing, exact splits, and one-tap UPI settlement.

## What I built

A cross-platform group expense splitter available as an open-source web app (`kotoholo.vercel.app`) and an Android APK wrapped with Tauri.

- Shareable group links supporting equal splits or exact per-person rupee amounts (`0` allowed) stored as integer paise.
- Deterministic remainder distribution (`₹100` split 3 ways → `₹33.34 + ₹33.33 + ₹33.33`) ensuring shares always sum back to the bill.
- Greedy settlement solver guaranteeing `n` people never require more than `n - 1` transfers, outputting pre-filled UPI links and QR codes.
- Google/email sign-in via Clerk plus React + Tauri Rust Android app sharing the same groups and balances as the web app.

## Architecture & implementation

- **Math & Settlement** · Integer-paise storage eliminates floating-point drift; exact balance matching pairs identical debtors/creditors first before greedy largest-pair reduction.
- **Clients & Auth** · JavaScript/React frontend paired with Clerk authentication, deployed on Vercel (`koto-holo`) and packaged into an Android APK via a Tauri Rust host (`koto-holo-app`).

## Challenges & tradeoffs

- **Greedy `n - 1` settlement vs. NP-hard minimum** · Finding the absolute minimum number of subset-sum transfers is computationally hard; greedy matching is fast, transparent, and provably bounded at `<= n - 1` payments.
- **Paise-exact invariants** · Storing integer paise and assigning rounding remainders deterministically by join order prevents penny discrepancies in net balances.

## Stack

- **Web & UI** · JavaScript, React, Clerk Auth, UPI Links & QR Codes, Vercel
- **Mobile Host** · Tauri (Rust), Android APK (`koto-holo-app`)
