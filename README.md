# AI Trading Platform

India + USA AI trading research and paper-trading platform (Nifty 50 first).

## What This Is

- **Phase 0 scaffold** for an AI-driven trading research platform
- **Paper trading only** — no live orders, no real money at risk
- **India focus (v1)**: Nifty 50 constituents only
- **Research tooling** for personal use, not a retail product

## What This Is NOT

- ❌ Live trading system (no broker integration yet)
- ❌ Financial advice or guaranteed returns
- ❌ Production-ready software
- ❌ Real-time data (Phase 0 uses static/delayed data only)
- ❌ Cryptocurrency or derivatives trading

## Quick Start

### Prerequisites

- Node.js 18+ (for web dashboard)
- Python 3.11+ (for API)

### Run the Web Dashboard

```bash
cd apps/web
npm install
npm run dev
```

Open http://localhost:3000

### Run the API

```bash
cd apps/api
pip install -r requirements.txt
uvicorn main:app --reload
```

API docs at http://localhost:8000/docs

## Project Structure

```
.
├── README.md                 # This file
├── docs/
│   ├── ARCHITECTURE.md       # System design
│   ├── INDIA_DATA_SOURCES.md # Tier-1 data sources catalog
│   ├── AGENTS.md             # AI agent specifications
│   ├── RISK_POLICY.md        # Risk management framework
│   └── ROADMAP.md            # Development phases
├── universe/
│   ├── nifty50.csv           # Nifty 50 constituents (symbols only)
│   └── sector_map.json       # Sector structure (EXAMPLE weights)
├── data/
│   └── gaps.md               # Public vs licensed data gaps
├── apps/
│   ├── web/                  # Next.js dashboard
│   └── api/                  # FastAPI backend
└── .gitignore
```

## Tier-1 Data Sources (India)

All data comes from official regulatory and exchange sources:

| Source | URL | Data Types |
|--------|-----|------------|
| NSE | https://www.nseindia.com | Constituents, prices, corporate actions |
| BSE | https://www.bseindia.com | Company info, filings |
| SEBI | https://www.sebi.gov.in | Regulatory orders, disclosures |
| MCA | https://www.mca.gov.in | Company master data |
| RBI | https://www.rbi.org.in | Interest rates, monetary policy |

See [docs/INDIA_DATA_SOURCES.md](docs/INDIA_DATA_SOURCES.md) for details.

## AI Agents

| Agent | Purpose | Status |
|-------|---------|--------|
| NSE Scanner | Monitor constituents, corporate actions | Stub |
| Fundamental Screener | Screen on financial metrics | Stub |
| Market Research | News aggregation (CONFIRMED/UNCONFIRMED) | Stub |
| Multibagger Hunter | High-growth with DISQUALIFY rules | Stub |
| Technical Analyst | Price action analysis | Stub (no data) |
| Trading Risk | **VETO authority** over all trades | Stub |

See [docs/AGENTS.md](docs/AGENTS.md) for specifications.

## Risk Management

The Trading Risk agent has absolute veto power. Trades are rejected if:

- Stock not liquid (avg. daily value < ₹10 Cr)
- Based solely on UNCONFIRMED sources
- Exceeds position limits (5% single stock, 25% sector)
- Daily loss > 2% (triggers halt)
- Emergency stop activated

See [docs/RISK_POLICY.md](docs/RISK_POLICY.md) for complete policy.

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Health check |
| `/v1/universe/nifty50` | GET | Nifty 50 constituents |
| `/v1/signals` | GET | Trading signals (empty in Phase 0) |
| `/v1/risk/status` | GET | Risk status and limits |

## Dashboard Pages

- **Overview**: Portfolio summary, P&L, agent status
- **Markets**: Nifty 50 constituents and sectors
- **Opportunities**: Trading signals (empty in Phase 0)
- **Agents**: Agent status and specifications
- **Risk**: Risk metrics and emergency controls

## Owned Paths

These files are maintained by the NSE Scanner agent:

- `universe/nifty50.csv` — Nifty 50 symbols (no prices)
- `universe/sector_map.json` — Sector structure (EXAMPLE weights)
- `data/gaps.md` — Public vs licensed data analysis

## USA / Alpaca (Future)

Alpaca paper trading for US markets is planned for Phase 6. No implementation in Phase 0.

## License & Disclaimer

**No guaranteed returns. Paper trading only. Not financial advice.**

This is personal research tooling. Use at your own risk.

## Roadmap

See [docs/ROADMAP.md](docs/ROADMAP.md) for development phases.

Current: **Phase 0 - Scaffold**
