"""
AI Trading Platform - Agent Interfaces

This package contains stub interfaces for all trading agents.
See docs/AGENTS.md for detailed specifications.

Agents:
- NSE Scanner: Monitors NSE for constituent changes
- Fundamental Screener: Screens stocks on fundamentals
- Market Research: Aggregates news (CONFIRMED/UNCONFIRMED)
- Multibagger Hunter: High-growth potential with DISQUALIFY rules
- Technical Analyst: Price action and indicators (no data in Phase 0)
- Trading Risk: VETO authority over all trades
"""

from .nse_scanner import NSEScannerAgent
from .fundamental_screener import FundamentalScreenerAgent
from .market_research import MarketResearchAgent
from .multibagger_hunter import MultibaggerHunterAgent
from .technical_analyst import TechnicalAnalystAgent
from .trading_risk import TradingRiskAgent

__all__ = [
    "NSEScannerAgent",
    "FundamentalScreenerAgent",
    "MarketResearchAgent",
    "MultibaggerHunterAgent",
    "TechnicalAnalystAgent",
    "TradingRiskAgent",
]
