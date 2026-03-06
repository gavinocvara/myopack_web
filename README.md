# MyoPack Web App

Oura Ring-style EMG rehab dashboard built with Next.js 14.  
Phase 1 + 2 complete — runs with simulated data, ready to connect to real hardware in Phase 3.

## Quick Start

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Deploy to Vercel

```bash
# Option A: Vercel CLI
npm install -g vercel
vercel --prod

# Option B: GitHub → vercel.com dashboard (zero config)
# Push this folder to a GitHub repo, then import it at vercel.com
```

## Project Structure

```
myopack-web/
├── app/
│   ├── today/page.tsx       # Today tab — balance ring, vital circles, muscle bars
│   ├── vitals/page.tsx      # Vitals tab — trends, channel breakdown, symmetry index
│   ├── health/page.tsx      # Health tab — recovery status, stats grid
│   ├── layout.tsx           # Root layout with EMGProvider
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── header.tsx       # Sticky header with session timer
│   │   └── bottom-nav.tsx   # 3-tab bottom navigation
│   └── dashboard/
│       ├── balance-score-ring.tsx     # Oura-style circular progress ring
│       ├── vital-circle.tsx           # Small ring indicators (EMG, Temp)
│       ├── status-banner.tsx          # Balance status card (Thriving/Good/Needs Care)
│       ├── muscle-activation-card.tsx # 4-channel EMG progress bars
│       └── monitor-button.tsx         # Start/Pause monitoring button
├── lib/
│   └── emg/
│       ├── calculations.ts  # Balance algorithm (ported from C++ main.cpp)
│       └── context.tsx      # React context — simulated 20 Hz EMG updates
└── vercel.json
```

## Architecture

**Phase 1 ✅** — Project foundation, EMG logic ported from C++, simulated data at 20 Hz (matches ESP32 loop)  
**Phase 2 ✅** — Oura-style dashboard: Today / Vitals / Health tabs, Framer Motion animations  
**Phase 3** — Supabase auth + database, user accounts, session logging  
**Phase 4** — Real Bluetooth/BLE connection to ESP32-C6 hardware  

## Connecting Real Hardware (Phase 4 Preview)

Replace `simulateEMGTick()` in `lib/emg/context.tsx` with a Web Bluetooth or WebSocket connection to the ESP32. The `EMGData` interface matches your C++ struct exactly.

## Design System

Follows Oura Ring color palette:
- `#151619` — Background (oura-black)
- `#2F4A73` — Navigation/header (helsinki)
- `#FC6558` — Primary accent (coral)
- `#10B981` — Optimal balance (green)
- `#F59E0B` — Caution (amber)
- `#EF4444` — Alert (red)
