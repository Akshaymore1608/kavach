# KAVACH — Sovereign AI Air-Gap Shield

> **100% Client-Side In-Memory Data Privacy & Cybersecurity Firewall for AI Workflows**  
> *Golden, Blue & Black Sovereign Cyber Theme • Zero External API Calls • Pure Browser Heap Execution • Mathematical Luhn Verification • Bidirectional Re-Hydrator*

---

## Overview

**KAVACH** (कवच — meaning *Armor / Shield*) is a sovereign client-side cybersecurity web application designed to air-gap sensitive enterprise data (FinTech transactions, KYC documents, patient records, auth tokens) before sending prompts to external Large Language Models (LLMs) such as ChatGPT, Claude, and Gemini.

Styled with a high-craft **Imperial Gold, Electric Sapphire Blue, and Obsidian Black** cyber defense HUD aesthetic, KAVACH couples tactical visual feedback with an uncompromising zero-trust architecture.

---

## Key Features

### 1. In-Memory Sanitization Workbench (`[EDIT OF FILE]`)
- **Dual Monospace Editors:** Monospace input stream with line numbers, row/character telemetry, and live highlighted diff view.
- **Color-Coded Inline Diff Chips:** Real-time visual chips displaying masked replacement tokens with hover tooltips detailing matched rules and checksum proofs.
- **Redaction Modes:**
  - **Full Mask:** `[REDACTED_EMAIL]`, `[REDACTED_PAN]`, `[REDACTED_CARD]`, etc.
  - **Partial Mask:** `p***a@payfast.in`, `XXXX-XXXX-XXXX-5671`, `+91-XXXXXX4321`.
  - **Consistent Pseudonymization:** Deterministic mapping across lines (`USER_01`, `PAN_01`, `CARD_01`) storing the reverse key dictionary strictly in browser RAM.
- **Drag & Drop / Upload:** Instant local parsing of `.txt`, `.csv`, `.json`, and `.log` files without server transmission.

### 2. Algorithmic PII & Luhn Verification Engine
- **Luhn Modulo 10 Check:** Validates 13–19 digit sequences. Authentic payment cards pass Luhn and are redacted.
- **False-Positive Trap Protection:** 16-digit non-card transaction identifiers (e.g. `TXN-9876543210123456`) fail Luhn and are cleanly preserved.
- **Indian National KYC Support:** Full RFC-compliant regex with priority matching for:
  - Indian Aadhaar (12-digit UID format `XXXX XXXX XXXX`)
  - Indian Income Tax PAN (`[A-Z]{5}[0-9]{4}[A-Z]{1}`)
  - Indian (`+91` & 10-digit mobile `[6-9]`) & International Phone Numbers
  - RFC-5322 Email Addresses
  - Octet-bounded IPv4 (0-255) & IPv6
  - High-Entropy API Secrets (Bearer, AWS Access Keys, Stripe Keys)

### 3. Bidirectional In-RAM AI Re-Hydrator
- Reverses pseudonymized tokens in LLM responses (e.g. `"Refund approved for USER_01 on CARD_01"`) back into true customer data in under 0.2ms using volatile browser RAM.
- **Crimson Panic Button (`Purge Session RAM`):** Instantly zeroes all memory dictionaries and clears volatile mappings.

### 4. Zero-Trust Air-Gap Network Shield
- Runtime interception of `window.fetch` and `XMLHttpRequest` to terminate any outbound network attempt before packets reach network sockets.
- Live badge reading **`KAVACH: 0 BYTES SENT`** with simulated leak sandbox test.

### 5. Compliance & Cryptographic Integrity
- **Hardware-Accelerated Web Crypto SHA-256:** Tamper-evident session fingerprinting via `crypto.subtle.digest`.
- **1-Click Audit Report Export:** Exportable compliance log (.json) satisfying DPDP Act 2023, HIPAA, GDPR Article 25, and PCI-DSS 4.0 requirements.

---

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (Custom Imperial Gold, Electric Blue & Obsidian Theme)
- **Icons:** Lucide React
- **Audio:** Web Audio API (Synthesized acoustic HUD effects, 0 external audio files)
- **Cryptography:** Native Web Crypto API (`crypto.subtle`)

---

## Getting Started

### Installation
```bash
git clone <your-repo-url>
cd cyberweb
npm install
```

### Running Locally
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

### Running Verification Tests
```bash
node test-engine.mjs
```

### Building for Production
```bash
npm run build
```
Generates production-ready static assets in the `dist/` directory.

---

## License
MIT License. 100% Client-Side In-Memory Execution.
