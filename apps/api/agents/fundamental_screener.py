"""
Fundamental Screener Agent

Screens stocks based on fundamental metrics from official filings.

Data Sources (Tier-1):
- BSE/NSE quarterly results
- MCA annual filings
- SEBI disclosures

Metrics analyzed:
- Revenue growth (YoY, QoQ)
- Profit margins
- ROE, ROCE
- Debt-to-equity
- Promoter holding changes
"""

from typing import Protocol
from enum import Enum
from dataclasses import dataclass


class FundamentalSignal(Enum):
    STRONG_BUY = "strong_buy"
    BUY = "buy"
    HOLD = "hold"
    SELL = "sell"
    STRONG_SELL = "strong_sell"


@dataclass
class FundamentalMetrics:
    symbol: str
    revenue_growth_yoy: float | None
    revenue_growth_qoq: float | None
    operating_margin: float | None
    net_margin: float | None
    roe: float | None
    roce: float | None
    debt_to_equity: float | None
    promoter_holding_pct: float | None
    promoter_holding_change_pct: float | None


@dataclass
class FundamentalScore:
    symbol: str
    score: float
    signal: FundamentalSignal
    metrics: FundamentalMetrics
    red_flags: list[str]


class FundamentalScreenerAgent(Protocol):
    """Fundamental Screener Agent Interface
    
    Analyzes company financials from official filings.
    Produces fundamental scores and identifies red flags.
    """
    
    async def screen_fundamentals(self, symbol: str) -> FundamentalScore:
        """Analyze fundamental metrics for a symbol.
        
        Args:
            symbol: Stock symbol (e.g., RELIANCE)
            
        Returns:
            Fundamental score with metrics and red flags
        """
        ...
    
    async def rank_universe(self, universe: list[str]) -> list[FundamentalScore]:
        """Rank all symbols in universe by fundamental score.
        
        Args:
            universe: List of stock symbols to analyze
            
        Returns:
            List of scores sorted by fundamental strength
        """
        ...
    
    async def detect_red_flags(self, symbol: str) -> list[str]:
        """Identify fundamental warning signs.
        
        Red flags include:
        - Declining margins (2+ consecutive quarters)
        - Rising debt-to-equity
        - Promoter holding decline
        - Negative cash flow
        - Auditor changes
        
        Args:
            symbol: Stock symbol to analyze
            
        Returns:
            List of red flag descriptions
        """
        ...


class FundamentalScreenerAgentStub:
    """Stub implementation of Fundamental Screener Agent.
    
    Phase 0: Returns empty/placeholder data.
    """
    
    async def screen_fundamentals(self, symbol: str) -> FundamentalScore:
        return FundamentalScore(
            symbol=symbol,
            score=0.0,
            signal=FundamentalSignal.HOLD,
            metrics=FundamentalMetrics(
                symbol=symbol,
                revenue_growth_yoy=None,
                revenue_growth_qoq=None,
                operating_margin=None,
                net_margin=None,
                roe=None,
                roce=None,
                debt_to_equity=None,
                promoter_holding_pct=None,
                promoter_holding_change_pct=None
            ),
            red_flags=["STUB: No data available"]
        )
    
    async def rank_universe(self, universe: list[str]) -> list[FundamentalScore]:
        return []
    
    async def detect_red_flags(self, symbol: str) -> list[str]:
        return ["STUB: No data available"]
