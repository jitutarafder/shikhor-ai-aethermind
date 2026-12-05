# Shikhor AI (শিখড় এআই) — Aethermind 2026 Round 1 Prototype 🌾

[![React](https://img.shields.io/badge/React-18.3+-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6+-3178C6.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4+-38B2AC.svg?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

> **Aethermind 2026 Round 1 Notice (Section 3.2 & 5.3):**  
> This repository contains **only the Round 1 static frontend UI prototype and documentation**. All backend APIs, database schemas, and AI/ML model implementations are intentionally excluded until the December 11–20 build window.

**Shikhor AI** is a Bangla-first, offline-ready agricultural decision-support, transparent equipment rental, and direct B2B crop marketplace platform designed for smallholder farmers in Bangladesh (**Category 2.1 — Agriculture / Agritech**).

---

## 🎯 UN SDG Alignment

- **SDG 2 (Zero Hunger) — Target 2.1, Target 2.3 & Target 2.4:**
  - **Target 2.1 & 2.3:** Increase small-scale farmer productivity and net income via direct B2B crop sales (0% farmer commission), affordable equipment sharing, and localized seasonal crop guidance.
  - **Target 2.4:** Promote climate-resilient, sustainable farming with weather activity windows and safe, non-excessive pesticide guidance.
- **SDG 1 (No Poverty) — Target 1.4:**
  - Bridge access to Krishi loans, fertilizer/seed subsidies, Krishok Cards, and NGO microfinance schemes through verified Bangla breaking-news alerts.

---

## 💼 Sustainable Business Model

- **100% Free for Farmers:** AI crop health check, weather windows, govt/bank/NGO scheme alerts, and offline knowledge base are free with **0% farmer crop-sale commission**.
- **Revenue Streams:**
  1. **Equipment Rental Service Fee (`4%`):** On each confirmed tractor, power tiller, harvester, or pump booking.
  2. **B2B Crop Marketplace Fee (`2%` Buyer-Side):** Paid by verified wholesalers/buyers on direct orders.
  3. **Pro Subscriptions (`৳300–৳1,000/mo`):** Verified Buyer Pro (`৳300/mo`) & Fleet Owner Pro (`৳1,000/mo`) for instant saved-search alerts, verified trust badges, and digital receipt management.
  4. **Institutional / NGO / Bank Insights:** Aggregated (non-PII) seasonal demand analytics and verified scheme outreach.
- **Anti-Bypass Protection:** Masked phone numbers in in-app chat, verified digital Bangla receipts (`TrxID`), and dispute protection keep transactions safely on-platform.

---

## 🤖 AI & External Tools Disclosure (Rule 7.2)

- **Planned Non-Wrapper AI & System Logic (Dec 11–20 Build Phase):**
  - Custom Bangla/Banglish intent classifier + reviewed agronomic knowledge guardrails (never lets an LLM invent pesticide dosages; escalates low-confidence cases to an Expert Review Portal).
  - Crop image sanitization pipeline (`Pillow`, EXIF stripping) + 64-district × 4-season advisory + transparent equipment ranking (`0.65 × price + 0.35 × distance`).
- **Frontend & Planned Open-Source / External Tools:**
  - React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, TanStack Query, React Hook Form, Zod, Dexie.js (IndexedDB), Leaflet + OpenStreetMap, Lucide React.
  - Planned backend/external services (Dec 11–20): FastAPI, SQLAlchemy, PostgreSQL/PostGIS, Google Gemini API adapter (for optional Bangla summaries), OpenWeather adapter, BRRI/BARC datasets, Firebase Phone Auth, Cloudinary.
  - AI coding assistance was used to accelerate frontend scaffolding and documentation.

---

## 🚀 Run Locally

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

---

## 📄 License

Licensed under the [MIT License](LICENSE).
