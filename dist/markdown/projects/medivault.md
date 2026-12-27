# MediVault

Encrypt and pin patient health records to IPFS with owner-controlled on-chain pointers and AI-generated plain-language summaries.

[GitHub](https://github.com/Ritabrata777)

## Problem

Medical reports are fragmented across clinics, locked behind provider portals, and written in dense clinical jargon that patients struggle to parse.

Patients who want direct ownership over sharing their records alongside readable summaries of their medical history.

## What I built

A patient-owned decentralized health vault combining encrypted IPFS storage, contract-backed access grants, and AI report summaries.

- Encrypted upload pipeline pinning records to IPFS and storing verifiable pointers on-chain.
- Owner-controlled sharing model to grant or revoke record access per recipient.
- AI summarization converting long medical reports into clear, chronological patient summaries.
- React vault interface for organizing records and managing permissions.

## Architecture & implementation

- **Client** · React frontend for uploading records, reviewing AI summaries, and toggling access grants.
- **Ownership & Storage** · Solidity contracts maintain verifiable storage pointers and owner permissions while encrypted files live on IPFS.
- **Summarization** · OpenAI-assisted summarization extracts plain-language takeaways from uploaded reports.

## Challenges & tradeoffs

- **Plain-language clarity vs. encryption** · Encrypted blobs on IPFS cannot be read directly by third-party search; decrypting client/session-side for authorized AI summarization keeps stored files protected while still surfacing readable summaries.
- **Storage permanence vs. revocability** · Because IPFS hashes are content-addressed, access control focuses on encrypting files and gating key/pointer release through owner-managed permissions.

## Stack

- **Frontend** · React
- **Storage & Contracts** · IPFS, Solidity
- **AI** · OpenAI-assisted summarization
