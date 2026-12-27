# MediChain

Log telemedicine record uploads, grants, and reads on-chain so patients and doctors share one auditable access trail.

[GitHub](https://github.com/Ritabrata777/MediChain-main) · [Aptos Variant](https://github.com/Ritabrata777/Medi-Chain-Aptos)

## Problem

Teleconsultations scatter medical files across separate apps and portals with no shared record of who viewed or forwarded a file.

Patients and doctors who need verifiable, identity-aware control over consultation records without trusting a single centralized log.

## What I built

A decentralized telemedicine access-control app pairing off-chain IPFS file storage with Solidity permission and audit contracts.

- Identity-aware record upload that pins consultation files to IPFS and anchors content hashes on-chain.
- Role- and identity-based view permissions managed through Solidity smart contracts.
- Immutable consultation audit log recording every read and share event on-chain.
- React interface with Firebase authentication showing full access history per medical record.

## Architecture & implementation

- **Client** · React frontend with Firebase authentication for managing patient and doctor sessions and inspecting per-record history.
- **Storage** · Consultation files are stored off-chain on IPFS while only lightweight content-addressed hashes live on-chain.
- **Access & Audit** · Solidity smart contracts enforce view permissions by identity and emit events on every read or share action.

## Challenges & tradeoffs

- **On-chain cost vs. verifiability** · Storing full medical files on-chain is expensive and exposes data; pinning files on IPFS and writing only hashes and access events keeps gas overhead low while preserving tamper-evident history.
- **Auth usability vs. wallet friction** · Combining Firebase app auth with contract-backed identity rules bridges familiar clinical sign-in with verifiable permission checks.

## Stack

- **Frontend** · React, Firebase Auth
- **Storage** · IPFS
- **Smart Contracts** · Solidity
