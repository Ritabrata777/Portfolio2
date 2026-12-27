# Signal Analyzer

Inspect unknown HF, VHF, and UHF IQ/WAV captures in a PyQt6 workbench, classify modulation, demodulate, apply FEC decoding, and generate an explainable AI brief.

[GitHub](https://github.com/Ritabrata777)

## Problem

Raw IQ and WAV radio recordings give little immediate insight without manually chaining spectrum plots, modulation classification, demodulation, and error-correction decoding.

RF engineers and SDR analysts who want one guided desktop workbench from raw capture to decoded payload and summary report.

## What I built

A PyQt6 desktop signal-intelligence tool combining live spectrum visualization, DSP demodulation, FEC recovery, and AI reporting.

- IQ and WAV file loader with interactive spectrum and constellation views rendered via `pyqtgraph`.
- Machine-learning modulation classifier guiding the downstream demodulation chain to recover audio and bitstreams.
- De-interleaving and forward error correction stage supporting Reed-Solomon (`reedsolo`) and LDPC decoding.
- Explainable AI summary brief exporting signal type, recovered content, and classification confidence.

## Architecture & implementation

- **Desktop UI & Plotting** · Python with `PyQt6` and `pyqtgraph` for responsive waveform, spectrum, and constellation rendering.
- **DSP & Decoding** · `NumPy`, `SciPy`, `scikit-learn`, `reedsolo`, and LDPC routines handle filtering, modulation classification, demodulation, and payload cleanup.

## Challenges & tradeoffs

- **Noisy captures vs. blind decoding** · Running hard bit-decisions on weak HF/VHF links corrupts payloads; pairing `scikit-learn` modulation classification with de-interleaving and Reed-Solomon/LDPC FEC recovers cleaner bits before generating the report.
- **Opaque predictions vs. analyst verification** · Showing constellation and spectrum views alongside classifier confidence lets operators verify each stage instead of trusting a single black-box label.

## Stack

- **GUI & Plotting** · Python, PyQt6, pyqtgraph
- **DSP & ML** · NumPy, SciPy, scikit-learn, `reedsolo`, LDPC
