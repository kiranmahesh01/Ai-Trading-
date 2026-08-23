# Roadmap

## Overview

This roadmap outlines the phased development of Kiran's AI Trading Platform. Each phase builds on the previous one, with risk controls as the foundation.

## Current Phase: Phase 0 - Scaffold

**Status**: In Progress

### Deliverables

- [x] Repository structure
- [x] Documentation framework
- [x] Architecture documentation
- [x] Agent interface definitions
- [x] Risk policy documentation
- [x] India data sources catalog
- [ ] Next.js web stub
- [ ] FastAPI API stub
- [ ] Universe files (Nifty 50, sectors)
- [ ] Data gaps documentation

### Technical Stack

- **Frontend**: Next.js 14+ with TypeScript
- **Backend**: FastAPI with Python 3.11+
- **Data**: Static CSV/JSON files
- **No live data or trading**

---

## Phase 1 - Data Foundation

**Focus**: Establish reliable data pipelines from Tier-1 sources

### Goals

1. Automated Nifty 50 constituent updates from NSE
2. Corporate actions calendar integration
3. Basic fundamental data from BSE filings
4. Data freshness monitoring

### Deliverables

- NSE Scanner agent implementation
- Data validation framework
- Caching layer for API calls
- Data staleness alerts

### Technical Requirements

- Web scraping with rate limiting
- Data normalization pipeline
- SQLite for local storage
- Scheduled jobs (cron or similar)

---

## Phase 2 - Agent Core

**Focus**: Implement core agent functionality

### Goals

1. Fundamental Screener with basic metrics
2. Market Research aggregation
3. Signal bus implementation
4. Agent status dashboard

### Deliverables

- Fundamental Screener agent
- Market Research agent (CONFIRMED/UNCONFIRMED tagging)
- Inter-agent communication
- Basic web dashboard

### Technical Requirements

- Agent framework/orchestration
- Event-driven architecture
- Real-time updates (WebSocket or SSE)

---

## Phase 3 - Risk Framework

**Focus**: Full risk management implementation

### Goals

1. Trading Risk agent with all veto rules
2. Position tracking (paper)
3. Circuit breakers
4. Risk dashboard

### Deliverables

- Trading Risk agent implementation
- Paper portfolio tracker
- Risk metrics calculation
- Emergency stop functionality

### Technical Requirements

- Portfolio state management
- Transaction logging
- Risk metric calculations
- Alert system

---

## Phase 4 - Advanced Agents

**Focus**: Specialized analysis agents

### Goals

1. Multibagger Hunter with DISQUALIFY rules
2. Technical Analyst (with historical data)
3. Cross-agent signal aggregation
4. Confidence scoring framework

### Deliverables

- Multibagger Hunter agent
- Technical Analyst agent
- Signal aggregation service
- Enhanced opportunity dashboard

### Technical Requirements

- Historical price data source
- Technical indicator library
- ML infrastructure (optional)

---

## Phase 5 - Paper Trading Execution

**Focus**: Simulated trade execution

### Goals

1. Paper trading engine
2. Order management
3. P&L tracking
4. Performance analytics

### Deliverables

- Paper trading engine
- Order book simulation
- Performance reports
- Trade journal

### Technical Requirements

- Order matching simulation
- Realistic slippage modeling
- Performance attribution

---

## Phase 6 - USA Market (Alpaca)

**Focus**: Extend to USA markets via Alpaca

### Goals

1. Alpaca paper trading integration
2. US market data integration
3. Cross-market opportunity comparison
4. Extended trading hours support

### Deliverables

- Alpaca API integration
- US market agents
- Multi-market dashboard
- Timezone handling

### Technical Requirements

- Alpaca SDK integration
- US market data handling
- Multi-market portfolio tracking

---

## Phase 7 - Production Preparation

**Focus**: Prepare for potential live trading

### Prerequisites

- 6+ months successful paper trading
- All risk gates consistently passing
- Regulatory compliance review
- Security audit

### Goals

1. Security hardening
2. Compliance documentation
3. Live trading infrastructure
4. Monitoring and alerting

### Deliverables

- Security audit completion
- Compliance checklist
- Production deployment pipeline
- 24/7 monitoring

### Technical Requirements

- Infrastructure as Code
- Secret management
- Audit logging
- Disaster recovery

---

## Out of Scope (No Current Plans)

1. **Options Trading**: Complex derivatives are excluded
2. **Intraday Trading**: Focus on swing/positional trades
3. **Crypto Trading**: Not in current scope
4. **Social Trading**: No copy trading features
5. **Retail Product**: This is personal research tooling

---

## Risk Gates for Phase Progression

Before advancing to each phase, these gates must pass:

| Gate | Criteria |
|------|----------|
| Documentation | All docs current and reviewed |
| Testing | 80%+ code coverage |
| Security | No critical vulnerabilities |
| Performance | Response times < thresholds |
| Risk | All risk rules implemented and tested |

---

## Success Metrics

### Technical

- API response time < 200ms (p95)
- Data freshness < 1 hour (market hours)
- System uptime > 99%
- Zero security incidents

### Research Quality

- Signal accuracy (backtested)
- Risk-adjusted returns (paper)
- Drawdown within limits
- Agent agreement rate

---

## Timeline

No specific calendar dates are assigned. Progression is based on:
1. Quality of deliverables
2. Risk gate passage
3. Available development time
4. External dependencies (data sources, APIs)

---

## References

- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- [AGENTS.md](./AGENTS.md) - Agent specifications
- [RISK_POLICY.md](./RISK_POLICY.md) - Risk framework
- [INDIA_DATA_SOURCES.md](./INDIA_DATA_SOURCES.md) - Data sources
