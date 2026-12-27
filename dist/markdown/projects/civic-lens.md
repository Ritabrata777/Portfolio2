# Civic Lens

Triage citizen complaints with duplicate and visual violation detection, then anchor every official status update and Proof-of-Fix on-chain.

[GitHub](https://github.com/Ritabrata777/Civic-Lens-) · [Live Demo](https://civic-lens-beige.vercel.app)

## Problem

Civic grievances frequently get lost, filed multiple times for the same issue, or marked resolved without verifiable proof.

Citizens and municipal officials who need accountable, ward-level tracking from initial complaint photo to verified resolution.

## What I built

A full-stack civic grievance platform combining AI intake triage, geospatial mapping, and blockchain-backed audit history.

- Citizen submission flow attaching photos and location coordinates to each complaint.
- Automated triage that classifies complaint category, flags duplicates using MiniLM embeddings, and detects visible violations with `YOLOv8n`.
- Official status workflow where each update is hashed to Solidity contracts via Hardhat and Ethers.js.
- Proof-of-Fix photo verification to close tickets and a MapLibre map showing ward-level progress.

## Architecture & implementation

- **Frontend** · Next.js 15 App Router with TypeScript, Tailwind, Shadcn UI, and MapLibre for ward-level complaint visualization.
- **AI Triage** · Genkit + Google GenAI for classification, `sentence-transformers` (MiniLM) for semantic duplicate checks, and OpenCV + `YOLOv8` + `scikit-learn` for visual detection.
- **Persistence & Audit** · Firebase, Mongoose, and SQLite support application records while Hardhat + Ethers.js Solidity contracts record immutable action hashes.

## Challenges & tradeoffs

- **Duplicate flood vs. missed complaints** · Strict string matching misses reworded reports for the same pothole or dump; semantic MiniLM embeddings catch near-duplicates while keeping citizen photos attached for review.
- **Proof vs. gas overhead** · Hashing status transitions on-chain rather than storing images on Solidity keeps verification tamper-evident without high storage costs.

## Stack

- **Web** · Next.js 15, TypeScript, Tailwind CSS, Shadcn UI, MapLibre
- **AI & Vision** · Genkit, Google GenAI, MiniLM (`sentence-transformers`), YOLOv8, OpenCV, scikit-learn
- **Data & Web3** · Solidity, Hardhat, Ethers.js, Firebase, Mongoose, SQLite
