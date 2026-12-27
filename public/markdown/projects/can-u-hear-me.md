# can u hear me?

Benchmark what a `50 ms` temporal energy summary retains about intended sensor events versus what it exposes about an unrelated frequency band, alongside an interactive local signal workstation.

[GitHub](https://github.com/Ritabrata777/Can-u-hear-me-) · [Live Demo](https://ritabrata77777-pro2.hf.space/) · [Preprint (PDF)](https://github.com/Ritabrata777/Can-u-hear-me-/blob/main/Can_U_Hear_Me_Preprint_2026.pdf) · [ResearchGate](https://www.researchgate.net/publication/419758576_Can_U_Hear_Me_Evaluating_Temporal_Energy_Summaries_for_Event_Utility_and_Carrier-Band_Disclosure_in_Synthetic_Sensor_Signals)

## Problem

Coarse signal summaries are often assumed to strip out unwanted side-channel frequency information while preserving event detection, yet that utility-versus-disclosure boundary is rarely measured on controlled synthetic populations.

Signal-processing researchers and privacy engineers evaluating representation granularity under controlled noise and quantization.

## What I built

A local signal-processing workstation, interactive browser mouse playground, and reproducible synthetic benchmark (**Protocol CUHM 0.1**).

- **Protocol CUHM 0.1** benchmark evaluating `1,200` independent 2-second synthetic signals per reference seed (`8,000 Hz`, `10 dB` white Gaussian noise, `12-bit` quantization, `180` held-out test families per run).
- Comparative feature pipeline testing `40 × 50 ms` RMS bins, pooled STFT power, global clip-wide RMS, and `64`-tree `ExtraTreesClassifier` across `1, 2, 3` burst counts and `300–500 Hz` vs `900–1100 Hz` carrier bands.
- Five sensitivity contrasts (`0 dB`, `20 dB`, AR-1 colored noise, `6-bit`, `16-bit`) with paired bootstrap confidence intervals (`2,000` replicates).
- Interactive Mouse Playground & Live Knock Detection Lab (`#playground`) enumerating pointing devices on Windows via Win32 Raw Input (`WM_INPUT`) alongside simulation mode.

## Architecture & implementation

- **Benchmark Engine** · Reproducible synthetic `MS01` signal generator and scikit-learn classifiers (`LogisticRegression`, `ExtraTreesClassifier`) with seeded splits (`1729`, `1730`, `1731`) and JSON benchmark outputs (`benchmark.json`).
- **Workstation & Packaging** · TypeScript web playground paired with Python signal-processing backend, Docker containerization, and Hugging Face Spaces deployment.
- **Hardware Input Guard** · Windows `WM_INPUT` path explicitly classifies device compatibility and flags integrated touchpads as `Unsupported hardware` instead of reporting misleading sensor data.

## Challenges & tradeoffs

- **Event utility vs. carrier-band disclosure** · Pooled STFT achieved `100.00%` carrier-band accuracy, whereas `50 ms` RMS kept burst-count balanced accuracy at `100.00%` while dropping carrier-band accuracy to `50.00%–55.00%` (`Δ = −45.00 to −50.00` pp).
- **Synthetic control vs. physical hardware claims** · Scoped results strictly to the synthetic `MS01` signal population in `RESEARCH.md` rather than claiming formal privacy guarantees or physical hardware side-channel proofs.

## Stack

- **App & Packaging** · TypeScript, Docker, Hugging Face Spaces
- **Signal & ML** · Python, NumPy, scikit-learn, STFT / RMS pipelines, Win32 Raw Input (`WM_INPUT`)
