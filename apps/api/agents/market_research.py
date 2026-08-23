"""
Market Research Agent

Aggregates and classifies market news and research with confidence tagging.

Classification:
- CONFIRMED: Official sources (exchange filings, regulatory orders)
- UNCONFIRMED: News reports, analyst opinions, social media

Data Sources:
- Exchange announcements (CONFIRMED)
- SEBI orders (CONFIRMED)
- News aggregators (UNCONFIRMED)
- Analyst reports (UNCONFIRMED)

CRITICAL: All items MUST be tagged CONFIRMED or UNCONFIRMED.
Trading Risk will REJECT trades based solely on UNCONFIRMED sources.
"""

from typing import Protocol
from enum import Enum
from dataclasses import dataclass
from datetime import datetime


class ConfidenceLevel(Enum):
    CONFIRMED = "confirmed"
    UNCONFIRMED = "unconfirmed"


@dataclass
class ResearchItem:
    symbol: str
    title: str
    summary: str
    source: str
    source_url: str | None
    confidence: ConfidenceLevel
    sentiment: float
    timestamp: datetime


@dataclass
class SentimentAnalysis:
    symbol: str
    overall_sentiment: float
    confirmed_sentiment: float | None
    unconfirmed_sentiment: float | None
    confirmed_count: int
    unconfirmed_count: int
    latest_item: ResearchItem | None


class MarketResearchAgent(Protocol):
    """Market Research Agent Interface
    
    Aggregates and classifies market information.
    
    CRITICAL: All items must be tagged CONFIRMED or UNCONFIRMED.
    The Trading Risk agent will REJECT trades based solely on
    UNCONFIRMED sources.
    """
    
    async def fetch_news(self, symbol: str) -> list[ResearchItem]:
        """Fetch and classify news for a symbol.
        
        All items are tagged with CONFIRMED or UNCONFIRMED confidence.
        
        Args:
            symbol: Stock symbol
            
        Returns:
            List of classified research items
        """
        ...
    
    async def aggregate_sentiment(self, symbol: str) -> SentimentAnalysis:
        """Calculate sentiment with confidence breakdown.
        
        Separates sentiment from CONFIRMED vs UNCONFIRMED sources.
        
        Args:
            symbol: Stock symbol
            
        Returns:
            Sentiment analysis with confidence breakdown
        """
        ...
    
    async def get_official_filings(self, symbol: str) -> list[ResearchItem]:
        """Fetch only CONFIRMED official filings.
        
        Sources: BSE, NSE, SEBI, MCA
        
        Args:
            symbol: Stock symbol
            
        Returns:
            List of CONFIRMED research items only
        """
        ...


class MarketResearchAgentStub:
    """Stub implementation of Market Research Agent.
    
    Phase 0: Returns empty/placeholder data.
    """
    
    async def fetch_news(self, symbol: str) -> list[ResearchItem]:
        return []
    
    async def aggregate_sentiment(self, symbol: str) -> SentimentAnalysis:
        return SentimentAnalysis(
            symbol=symbol,
            overall_sentiment=0.0,
            confirmed_sentiment=None,
            unconfirmed_sentiment=None,
            confirmed_count=0,
            unconfirmed_count=0,
            latest_item=None
        )
    
    async def get_official_filings(self, symbol: str) -> list[ResearchItem]:
        return []
