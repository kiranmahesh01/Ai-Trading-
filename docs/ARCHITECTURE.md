# Architecture

## Overview

Kiran's AI Trading Platform is a monorepo for India + USA AI-driven trading research and paper-trading. Version 1 focuses exclusively on India Nifty 50 paper trading with no live orders.

## System Design

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (Next.js)                             │
│  ┌─────────┐ ┌─────────┐ ┌──────────────┐ ┌─────────┐ ┌─────────┐          │
│  │Overview │ │Markets  │ │Opportunities │ │ Agents  │ │  Risk   │          │
│  └────┬────┘ └────┬────┘ └──────┬───────┘ └────┬────┘ └────┬────┘          │
└───────┼──────────┼─────────────┼──────────────┼──────────┼──────────────────┘
        │          │             │              │          │
        └──────────┴─────────────┴──────────────┴──────────┘
                                 │
                           ┌─────▼─────┐
                           │  FastAPI  │
                           │    API    │
                           └─────┬─────┘
                                 │
        ┌────────────────────────┼────────────────────────┐
        │                        │                        │
   ┌────▼────┐             ┌─────▼─────┐            ┌─────▼─────┐
   │Universe │             │  Signals  │            │   Risk    │
   │ Service │             │  Service  │            │  Service  │
   └────┬────┘             └─────┬─────┘            └─────┬─────┘
        │                        │                        │
        └────────────────────────┼────────────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │      AGENT LAYER        │
                    │  ┌──────────────────┐   │
                    │  │   NSE Scanner    │   │
                    │  │   Fundamental    │   │
                    │  │   Screener       │   │
                    │  │   Market         │   │
                    │  │   Research       │   │
                    │  │   Multibagger    │   │
                    │  │   Hunter         │   │
                    │  │   Technical      │   │
                    │  │   Analyst        │   │
                    │  │   Trading Risk   │   │
                    │  └──────────────────┘   │
                    └────────────┬────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │    DATA LAYER           │
                    │  ┌──────────────────┐   │
                    │  │ Tier-1 Sources   │   │
                    │  │ NSE, BSE, SEBI   │   │
                    │  │ MCA, RBI         │   │
                    │  └──────────────────┘   │
                    └─────────────────────────┘
```

## Components

### Frontend (apps/web)

- **Framework**: Next.js with TypeScript
- **Purpose**: Dashboard for monitoring AI agents, viewing opportunities, and managing risk
- **Key Pages**:
  - Overview: Portfolio summary, P&L (paper trading), agent status
  - Markets: Nifty 50 constituents, sector breakdown
  - Opportunities: Filtered signals from agents
  - Agents: Status, confidence scores, recent actions
  - Risk: Position limits, daily loss, emergency controls

### Backend (apps/api)

- **Framework**: FastAPI (Python)
- **Purpose**: REST API for agent orchestration, data aggregation, and risk management
- **Key Endpoints**:
  - `GET /health` - API health check
  - `GET /v1/universe/nifty50` - Nifty 50 constituent list
  - `GET /v1/signals` - Trading signals from agents
  - `GET /v1/risk/status` - Current risk metrics and limits

### Agent Layer

See [AGENTS.md](./AGENTS.md) for detailed agent specifications.

Each agent runs independently and publishes findings to a shared signal bus. The Trading Risk agent has veto power over all trading decisions.

### Data Layer

- **universe/**: Static constituent lists and sector mappings
- **data/**: Documentation on data sources and gaps
- **Runtime**: Agents fetch from Tier-1 sources (NSE, BSE, SEBI, MCA, RBI)

## Data Flow

1. **NSE Scanner** polls official NSE Indices for constituent changes
2. **Agents** analyze data and emit signals with confidence scores
3. **Trading Risk** validates signals against risk policy
4. **API** aggregates approved signals for frontend consumption
5. **Dashboard** displays actionable opportunities (paper trading only)

## Deployment

Phase 0 is local development only. Future phases will add:
- Containerization (Docker)
- Cloud deployment
- Real-time data feeds (licensed)
- Paper trading execution (Alpaca for USA)

## Security Principles

- No secrets in repository
- No live trading credentials in Phase 0
- All sample data clearly marked as EXAMPLE DATA
- Risk gates must pass before any simulated trade
