# AI Trading Agents

## Overview

The platform uses specialized AI agents, each with a distinct responsibility. Agents operate independently and publish findings to a shared signal bus. The Trading Risk agent has ultimate veto authority over all trading decisions.

## Agent Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         SIGNAL BUS                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ NSE Scanner  │  │ Fundamental  │  │   Market     │              │
│  │              │  │  Screener    │  │  Research    │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                 │                 │                       │
│         ▼                 ▼                 ▼                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │ Multibagger  │  │  Technical   │  │   Trading    │  ◄── VETO   │
│  │   Hunter     │  │   Analyst    │  │    Risk      │     POWER   │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

## Agent Specifications

---

### 1. NSE Scanner

**Owner**: universe/nifty50.csv, universe/sector_map.json, data/gaps.md

**Purpose**: Monitor NSE official sources for constituent changes, corporate actions, and regulatory filings.

**Data Sources**:
- NSE Indices constituent lists
- NSE corporate actions calendar
- NSE trading holidays

**Outputs**:
- Constituent change alerts
- Corporate action notifications
- Data freshness reports

**Interface**:

```python
# Owner: NSE Scanner Agent
# File: apps/api/agents/nse_scanner.py

from typing import Protocol
from datetime import date

class NSEScannerAgent(Protocol):
    """NSE Scanner Agent Interface
    
    Monitors NSE official sources for:
    - Index constituent changes
    - Corporate actions (dividends, splits, bonuses)
    - Regulatory filings
    """
    
    async def scan_constituents(self, index: str = "NIFTY50") -> list[dict]:
        """Fetch current index constituents from NSE"""
        ...
    
    async def scan_corporate_actions(self, from_date: date, to_date: date) -> list[dict]:
        """Fetch upcoming corporate actions"""
        ...
    
    async def check_data_freshness(self) -> dict:
        """Report on data staleness"""
        ...
```

---

### 2. Fundamental Screener

**Purpose**: Screen stocks based on fundamental metrics from official filings.

**Data Sources**:
- BSE/NSE quarterly results
- MCA annual filings
- SEBI disclosures

**Metrics**:
- Revenue growth (YoY, QoQ)
- Profit margins
- ROE, ROCE
- Debt-to-equity
- Promoter holding changes

**Outputs**:
- Fundamental scores
- Red flags (declining margins, rising debt)
- Comparison rankings

**Interface**:

```python
# Owner: Fundamental Screener Agent
# File: apps/api/agents/fundamental_screener.py

from typing import Protocol
from enum import Enum

class FundamentalSignal(Enum):
    STRONG_BUY = "strong_buy"
    BUY = "buy"
    HOLD = "hold"
    SELL = "sell"
    STRONG_SELL = "strong_sell"

class FundamentalScreenerAgent(Protocol):
    """Fundamental Screener Agent Interface
    
    Analyzes company financials from official filings.
    """
    
    async def screen_fundamentals(self, symbol: str) -> dict:
        """Analyze fundamental metrics for a symbol"""
        ...
    
    async def rank_universe(self, universe: list[str]) -> list[dict]:
        """Rank all symbols in universe by fundamental score"""
        ...
    
    async def detect_red_flags(self, symbol: str) -> list[str]:
        """Identify fundamental warning signs"""
        ...
```

---

### 3. Market Research

**Purpose**: Aggregate and classify market news and research with confidence tagging.

**Classification**:
- **CONFIRMED**: Official sources (exchange filings, regulatory orders)
- **UNCONFIRMED**: News reports, analyst opinions, social media

**Data Sources**:
- Exchange announcements
- SEBI orders
- News aggregators (tagged as UNCONFIRMED)

**Outputs**:
- Classified research items
- Sentiment indicators
- Source credibility scores

**Interface**:

```python
# Owner: Market Research Agent
# File: apps/api/agents/market_research.py

from typing import Protocol
from enum import Enum

class ConfidenceLevel(Enum):
    CONFIRMED = "confirmed"      # Official sources only
    UNCONFIRMED = "unconfirmed"  # News, opinions, social

class MarketResearchAgent(Protocol):
    """Market Research Agent Interface
    
    Aggregates and classifies market information.
    CRITICAL: All items must be tagged CONFIRMED or UNCONFIRMED.
    """
    
    async def fetch_news(self, symbol: str) -> list[dict]:
        """Fetch and classify news for a symbol"""
        ...
    
    async def aggregate_sentiment(self, symbol: str) -> dict:
        """Calculate sentiment with confidence breakdown"""
        ...
    
    async def get_official_filings(self, symbol: str) -> list[dict]:
        """Fetch only CONFIRMED official filings"""
        ...
```

---

### 4. Multibagger Hunter

**Purpose**: Identify high-growth potential stocks with strict disqualification rules.

**Strategy**: Look for companies with potential for 2x+ returns over medium term.

**DISQUALIFY Rules** (automatic rejection):
1. Market cap < ₹500 Cr (liquidity risk)
2. Promoter holding < 25%
3. Pledged shares > 20% of promoter holding
4. Negative operating cash flow for 2+ consecutive years
5. Debt-to-equity > 2.0 (non-financial companies)
6. Under SEBI investigation or regulatory action
7. Frequent auditor changes (2+ in 3 years)
8. Related party transactions > 10% of revenue

**Outputs**:
- Multibagger candidates
- Disqualification reasons
- Growth thesis (requires CONFIRMED sources)

**Interface**:

```python
# Owner: Multibagger Hunter Agent
# File: apps/api/agents/multibagger_hunter.py

from typing import Protocol
from dataclasses import dataclass

@dataclass
class DisqualificationResult:
    disqualified: bool
    reasons: list[str]
    
class MultibaggerHunterAgent(Protocol):
    """Multibagger Hunter Agent Interface
    
    Identifies high-growth potential with strict DISQUALIFY rules.
    """
    
    async def check_disqualification(self, symbol: str) -> DisqualificationResult:
        """Check if symbol fails any DISQUALIFY rule"""
        ...
    
    async def scan_candidates(self, universe: list[str]) -> list[dict]:
        """Scan universe for multibagger candidates"""
        ...
    
    async def build_thesis(self, symbol: str) -> dict:
        """Build investment thesis (requires CONFIRMED sources)"""
        ...
```

---

### 5. Technical Analyst

**Purpose**: Analyze price action and technical indicators.

**Note**: Phase 0 does not include live price data. This agent is stubbed for future implementation.

**Indicators** (planned):
- Moving averages (SMA, EMA)
- RSI, MACD
- Volume analysis
- Support/resistance levels
- Chart patterns

**Interface**:

```python
# Owner: Technical Analyst Agent
# File: apps/api/agents/technical_analyst.py

from typing import Protocol

class TechnicalAnalystAgent(Protocol):
    """Technical Analyst Agent Interface
    
    NOTE: Phase 0 stub. No live price data available.
    """
    
    async def analyze_technicals(self, symbol: str) -> dict:
        """Analyze technical indicators (STUB - no live data)"""
        ...
    
    async def detect_patterns(self, symbol: str) -> list[dict]:
        """Detect chart patterns (STUB - no live data)"""
        ...
    
    async def get_support_resistance(self, symbol: str) -> dict:
        """Calculate support/resistance levels (STUB - no live data)"""
        ...
```

---

### 6. Trading Risk

**Owner**: Risk management and trade veto authority

**Purpose**: Validate all trading signals against risk policy. Has **VETO POWER** over all trades.

**VETO Rules** (trade rejected if any apply):

| Rule | Description |
|------|-------------|
| F&O Liquidity | Stock not in F&O segment = higher risk, flag for review |
| Liquidity Check | Average daily volume < ₹10 Cr = reject |
| UNCONFIRMED-only Thesis | Trade based solely on UNCONFIRMED research = reject |
| Position Limit | Single position > 5% of portfolio = reject |
| Sector Concentration | Single sector > 25% of portfolio = reject |
| Daily Loss Kill | Daily loss > 2% of portfolio = halt all trading |
| Emergency Stop | Manual kill switch activated = halt all trading |

**Interface**:

```python
# Owner: Trading Risk Agent
# File: apps/api/agents/trading_risk.py

from typing import Protocol
from dataclasses import dataclass
from enum import Enum

class VetoReason(Enum):
    FO_LIQUIDITY = "fo_liquidity"
    LOW_VOLUME = "low_volume"
    UNCONFIRMED_ONLY = "unconfirmed_only"
    POSITION_LIMIT = "position_limit"
    SECTOR_CONCENTRATION = "sector_concentration"
    DAILY_LOSS_KILL = "daily_loss_kill"
    EMERGENCY_STOP = "emergency_stop"

@dataclass
class RiskCheckResult:
    approved: bool
    vetoed: bool
    veto_reasons: list[VetoReason]
    warnings: list[str]

class TradingRiskAgent(Protocol):
    """Trading Risk Agent Interface
    
    Has VETO POWER over all trading decisions.
    See RISK_POLICY.md for complete policy documentation.
    """
    
    async def check_trade(self, signal: dict) -> RiskCheckResult:
        """Validate a trade signal against risk policy"""
        ...
    
    async def get_portfolio_risk(self) -> dict:
        """Get current portfolio risk metrics"""
        ...
    
    async def activate_emergency_stop(self) -> None:
        """Activate emergency stop - halts all trading"""
        ...
    
    async def deactivate_emergency_stop(self) -> None:
        """Deactivate emergency stop (requires manual confirmation)"""
        ...
    
    async def get_risk_status(self) -> dict:
        """Get current risk status and limits"""
        ...
```

---

## Signal Format

All agents emit signals in a standard format:

```python
{
    "agent": "fundamental_screener",
    "symbol": "RELIANCE",
    "signal_type": "buy",
    "confidence": 0.75,
    "thesis": {
        "summary": "Strong quarterly results with margin expansion",
        "sources": [
            {"type": "CONFIRMED", "source": "BSE Filing", "url": "..."}
        ]
    },
    "timestamp": "2024-01-15T10:30:00Z",
    "expires": "2024-01-22T10:30:00Z"
}
```

## Agent Status Codes

| Status | Meaning |
|--------|---------|
| `ACTIVE` | Agent running normally |
| `PAUSED` | Agent paused (manual or automatic) |
| `ERROR` | Agent encountered error |
| `STALE` | Agent data is stale (> threshold age) |

## Implementation Status (Phase 0)

| Agent | Status |
|-------|--------|
| NSE Scanner | Interface defined, stub implementation |
| Fundamental Screener | Interface defined, stub implementation |
| Market Research | Interface defined, stub implementation |
| Multibagger Hunter | Interface defined, stub implementation |
| Technical Analyst | Interface defined, stub (no price data) |
| Trading Risk | Interface defined, stub implementation |

All agents will be implemented incrementally in future phases. See [ROADMAP.md](./ROADMAP.md).
