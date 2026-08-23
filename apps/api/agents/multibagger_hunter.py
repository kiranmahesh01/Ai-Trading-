"""
Multibagger Hunter Agent

Identifies high-growth potential stocks with strict disqualification rules.
Strategy: Look for companies with potential for 2x+ returns over medium term.

DISQUALIFY Rules (automatic rejection):
1. Market cap < ₹500 Cr (liquidity risk)
2. Promoter holding < 25%
3. Pledged shares > 20% of promoter holding
4. Negative operating cash flow for 2+ consecutive years
5. Debt-to-equity > 2.0 (non-financial companies)
6. Under SEBI investigation or regulatory action
7. Frequent auditor changes (2+ in 3 years)
8. Related party transactions > 10% of revenue

All theses MUST include CONFIRMED sources.
"""

from typing import Protocol
from dataclasses import dataclass
from enum import Enum


class DisqualifyReason(Enum):
    LOW_MARKET_CAP = "Market cap < ₹500 Cr"
    LOW_PROMOTER_HOLDING = "Promoter holding < 25%"
    HIGH_PLEDGED_SHARES = "Pledged shares > 20% of promoter holding"
    NEGATIVE_CASH_FLOW = "Negative operating cash flow for 2+ years"
    HIGH_DEBT = "Debt-to-equity > 2.0"
    REGULATORY_ACTION = "Under SEBI investigation or regulatory action"
    AUDITOR_CHANGES = "Frequent auditor changes (2+ in 3 years)"
    HIGH_RELATED_PARTY = "Related party transactions > 10% of revenue"


@dataclass
class DisqualificationResult:
    symbol: str
    disqualified: bool
    reasons: list[DisqualifyReason]
    warnings: list[str]


@dataclass
class MultibaggerCandidate:
    symbol: str
    company_name: str
    market_cap_cr: float
    growth_score: float
    disqualification: DisqualificationResult


@dataclass
class InvestmentThesis:
    symbol: str
    summary: str
    bull_case: str
    bear_case: str
    target_return_pct: float
    time_horizon_months: int
    confidence: float
    confirmed_sources: list[str]
    has_confirmed_backing: bool


class MultibaggerHunterAgent(Protocol):
    """Multibagger Hunter Agent Interface
    
    Identifies high-growth potential with strict DISQUALIFY rules.
    All investment theses MUST be backed by CONFIRMED sources.
    """
    
    async def check_disqualification(self, symbol: str) -> DisqualificationResult:
        """Check if symbol fails any DISQUALIFY rule.
        
        Rules checked:
        1. Market cap >= ₹500 Cr
        2. Promoter holding >= 25%
        3. Pledged shares <= 20%
        4. Positive operating cash flow
        5. Debt-to-equity <= 2.0
        6. No regulatory action
        7. No frequent auditor changes
        8. Related party transactions <= 10%
        
        Args:
            symbol: Stock symbol
            
        Returns:
            Disqualification result with reasons
        """
        ...
    
    async def scan_candidates(self, universe: list[str]) -> list[MultibaggerCandidate]:
        """Scan universe for multibagger candidates.
        
        Filters out disqualified stocks and ranks remaining by
        growth potential.
        
        Args:
            universe: List of stock symbols
            
        Returns:
            List of candidates sorted by growth score
        """
        ...
    
    async def build_thesis(self, symbol: str) -> InvestmentThesis:
        """Build investment thesis (requires CONFIRMED sources).
        
        The thesis will be rejected by Trading Risk if it lacks
        CONFIRMED source backing.
        
        Args:
            symbol: Stock symbol
            
        Returns:
            Investment thesis with source documentation
        """
        ...


class MultibaggerHunterAgentStub:
    """Stub implementation of Multibagger Hunter Agent.
    
    Phase 0: Returns empty/placeholder data.
    """
    
    async def check_disqualification(self, symbol: str) -> DisqualificationResult:
        return DisqualificationResult(
            symbol=symbol,
            disqualified=True,
            reasons=[],
            warnings=["STUB: No data available to check disqualification"]
        )
    
    async def scan_candidates(self, universe: list[str]) -> list[MultibaggerCandidate]:
        return []
    
    async def build_thesis(self, symbol: str) -> InvestmentThesis:
        return InvestmentThesis(
            symbol=symbol,
            summary="STUB: No thesis available",
            bull_case="",
            bear_case="",
            target_return_pct=0.0,
            time_horizon_months=0,
            confidence=0.0,
            confirmed_sources=[],
            has_confirmed_backing=False
        )
