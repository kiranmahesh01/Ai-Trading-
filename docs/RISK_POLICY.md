# Risk Policy

## Overview

This document defines the risk management framework for Kiran's AI Trading Platform. The Trading Risk agent enforces these policies and has **absolute veto power** over all trading decisions.

**Current Mode**: Paper Trading Only (Phase 0)

## Core Principles

1. **Capital Preservation First**: Protecting capital takes priority over returns
2. **No Single Point of Failure**: Multiple independent risk checks
3. **Fail Safe**: When in doubt, reject the trade
4. **Transparency**: All vetoes are logged with reasons
5. **Manual Override**: Emergency stop is always available

## Veto Rules

The Trading Risk agent will **automatically reject** any trade that triggers these rules:

### 1. Liquidity Checks

| Rule | Threshold | Action |
|------|-----------|--------|
| F&O Segment | Stock not in F&O | Flag for review (higher risk) |
| Daily Volume | Avg. daily value < ₹10 Cr | **REJECT** |
| Bid-Ask Spread | Spread > 0.5% | **REJECT** |
| Impact Cost | > 0.5% for ₹10 Lakh order | **REJECT** |

**Rationale**: Illiquid stocks carry execution risk and may be difficult to exit.

### 2. Research Quality

| Rule | Condition | Action |
|------|-----------|--------|
| UNCONFIRMED-only Thesis | Trade based solely on UNCONFIRMED sources | **REJECT** |
| No Thesis | Trade has no documented thesis | **REJECT** |
| Stale Research | Research > 7 days old | **REJECT** |

**Rationale**: Trading decisions must be based on verifiable, current information.

### 3. Position Limits

| Rule | Threshold | Action |
|------|-----------|--------|
| Single Stock | > 5% of portfolio | **REJECT** |
| Single Sector | > 25% of portfolio | **REJECT** |
| Single Trade Size | > 2% of portfolio | **REJECT** |
| Pending Orders | > 10% of portfolio in open orders | **REJECT** |

**Rationale**: Concentration risk can lead to catastrophic losses.

### 4. Loss Controls

| Rule | Threshold | Action |
|------|-----------|--------|
| Daily Loss | > 2% of portfolio | **HALT ALL TRADING** |
| Weekly Loss | > 5% of portfolio | **HALT ALL TRADING** |
| Single Stock Loss | > 30% from entry | **FORCE EXIT** |
| Drawdown | > 15% from peak | **HALT ALL TRADING** |

**Rationale**: Automated circuit breakers prevent emotional trading during drawdowns.

### 5. Emergency Controls

| Control | Trigger | Action |
|---------|---------|--------|
| Emergency Stop | Manual activation | **HALT ALL TRADING** |
| Market Halt | Exchange circuit breaker | **HALT ALL TRADING** |
| System Error | Agent errors > threshold | **HALT ALL TRADING** |
| Data Staleness | No data update > 1 hour during market | **HALT ALL TRADING** |

## Position Sizing

### Kelly Criterion (Modified)

For each trade, position size is calculated as:

```
Position Size = (Edge × Confidence) / Risk
```

Where:
- **Edge**: Expected return based on analysis
- **Confidence**: Agent confidence score (0-1)
- **Risk**: Maximum acceptable loss

### Additional Constraints

- Never exceed position limit rules above
- Paper trading may use larger sizes for learning
- Real trading (future) will use fractional Kelly (25-50%)

## Entry/Exit Rules

### Entry Conditions

All must be true:
1. At least one agent has BUY signal
2. No agent has SELL signal
3. Trading Risk approves (no veto)
4. Market is open
5. Position limits allow the trade

### Exit Conditions

Any one triggers exit:
1. Stop loss hit (configurable, default 5%)
2. Target hit (configurable)
3. Trailing stop triggered
4. Any agent issues SELL signal
5. Manual exit
6. Time-based exit (position held > max days)

## Risk Metrics

The Trading Risk agent tracks these metrics continuously:

### Portfolio Level

| Metric | Description |
|--------|-------------|
| Total Exposure | Sum of all position values |
| Cash Ratio | Cash / Total Portfolio |
| Sector Exposure | Value by sector |
| Beta | Portfolio sensitivity to Nifty |
| VaR (95%) | Value at Risk at 95% confidence |

### Position Level

| Metric | Description |
|--------|-------------|
| Unrealized P&L | Current profit/loss |
| Days Held | Time in position |
| Distance from Stop | Current price vs stop loss |
| Liquidity Score | Based on volume and spread |

## Audit Trail

All risk decisions are logged:

```json
{
    "timestamp": "2024-01-15T10:30:00Z",
    "trade_id": "TRD-001",
    "symbol": "RELIANCE",
    "action": "BUY",
    "quantity": 10,
    "risk_check": {
        "approved": false,
        "vetoed": true,
        "veto_reasons": ["position_limit"],
        "warnings": ["near_sector_limit"],
        "portfolio_state": {
            "position_pct": 5.2,
            "sector_pct": 23.1
        }
    }
}
```

## Paper Trading Specifics

During Phase 0 (paper trading):

1. All trades are simulated, no real orders
2. Slippage is estimated at 0.1%
3. Brokerage is estimated at 0.03%
4. Risk limits are enforced as if real
5. Circuit breakers are active

## Escalation Matrix

| Severity | Condition | Response |
|----------|-----------|----------|
| **LOW** | Single veto, normal operations | Log and continue |
| **MEDIUM** | Multiple vetoes, approaching limits | Alert user |
| **HIGH** | Limit breached, single circuit breaker | Halt new trades |
| **CRITICAL** | Multiple circuit breakers, system error | Halt all activity, require manual review |

## Manual Controls

### Emergency Stop

Immediately halts all trading activity:

```
POST /v1/risk/emergency-stop
Authorization: Required
Body: { "reason": "string" }
```

### Resume Trading

Requires explicit confirmation:

```
POST /v1/risk/resume
Authorization: Required
Body: { "confirm": true, "reason": "string" }
```

## Future Enhancements

1. Machine learning-based risk scoring
2. Cross-asset correlation monitoring
3. Options hedging integration
4. Real-time news sentiment integration
5. Multi-account risk aggregation

## References

- [AGENTS.md](./AGENTS.md) - Agent specifications including Trading Risk
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System architecture
- [ROADMAP.md](./ROADMAP.md) - Implementation timeline
