# TollChain

Settle RFID highway toll events on-chain while proving vehicle authorization through Anon-Aadhaar zero-knowledge proofs without exposing driver identity.

[GitHub](https://github.com/Ritabrata777)

## Problem

Automated toll plazas need fast settlement without building a public, linkable trail of where an individual driver travels.

Transportation and Web3 builders exploring how zero-knowledge identity can authenticate toll passes privately.

## What I built

An RFID-to-blockchain tolling prototype pairing zero-knowledge identity proofs with local-chain settlement and receipt tracking.

- RFID pass event flow simulating toll booth vehicle reads.
- Anon-Aadhaar zero-knowledge proof verification confirming driver authorization without revealing personal identity fields.
- Foundry Solidity contract settling toll charges and emitting verifiable pass receipts.
- Scaffold-ETH 2 + Next.js interface displaying recent passes and settlement receipts.

## Architecture & implementation

- **Frontend** · Next.js built on Scaffold-ETH 2 for wallet interaction, pass simulation, and receipt inspection.
- **Contracts** · Solidity smart contracts developed and tested with Foundry for toll settlement and event logging.
- **Privacy Layer** · Anon-Aadhaar ZK identity proofs verify eligibility off-chain/in-proof before settlement executes.

## Challenges & tradeoffs

- **Identity assurance vs. travel privacy** · Linking raw Aadhaar or KYC IDs directly to on-chain toll logs exposes movement history; Anon-Aadhaar proofs establish valid membership without publishing personal identifiers.
- **Throughput vs. on-chain settlement** · Simulating on a local Foundry chain validates contract and ZK flow cleanly before considering rollup/L2 batching for real plaza latency.

## Stack

- **Web** · Next.js, Scaffold-ETH 2
- **Smart Contracts** · Solidity, Foundry
- **Privacy** · Anon-Aadhaar ZK Identity
