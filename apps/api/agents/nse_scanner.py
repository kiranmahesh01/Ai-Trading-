"""
NSE Scanner Agent

Owner: universe/nifty50.csv, universe/sector_map.json, data/gaps.md

Monitors NSE official sources for:
- Index constituent changes
- Corporate actions (dividends, splits, bonuses)
- Regulatory filings

Data Sources (Tier-1):
- NSE India: https://www.nseindia.com
- Nifty Indices: https://www.niftyindices.com
"""

from typing import Protocol
from datetime import date
from dataclasses import dataclass


@dataclass
class ConstituentInfo:
    symbol: str
    company_name: str
    industry: str


@dataclass 
class CorporateAction:
    symbol: str
    action_type: str
    ex_date: date
    record_date: date
    details: str


@dataclass
class DataFreshnessReport:
    source: str
    last_updated: date
    is_stale: bool
    staleness_threshold_days: int


class NSEScannerAgent(Protocol):
    """NSE Scanner Agent Interface
    
    Monitors NSE official sources for index constituent changes,
    corporate actions, and data freshness.
    
    Owner paths:
    - universe/nifty50.csv
    - universe/sector_map.json  
    - data/gaps.md
    """
    
    async def scan_constituents(self, index: str = "NIFTY50") -> list[ConstituentInfo]:
        """Fetch current index constituents from NSE.
        
        Args:
            index: Index name (default: NIFTY50)
            
        Returns:
            List of constituent information
        """
        ...
    
    async def scan_corporate_actions(
        self, 
        from_date: date, 
        to_date: date
    ) -> list[CorporateAction]:
        """Fetch upcoming corporate actions.
        
        Args:
            from_date: Start date for action search
            to_date: End date for action search
            
        Returns:
            List of corporate actions in date range
        """
        ...
    
    async def check_data_freshness(self) -> list[DataFreshnessReport]:
        """Report on data staleness for all monitored sources.
        
        Returns:
            List of freshness reports per source
        """
        ...


class NSEScannerAgentStub:
    """Stub implementation of NSE Scanner Agent.
    
    Phase 0: Returns empty/placeholder data.
    """
    
    async def scan_constituents(self, index: str = "NIFTY50") -> list[ConstituentInfo]:
        return []
    
    async def scan_corporate_actions(
        self, 
        from_date: date, 
        to_date: date
    ) -> list[CorporateAction]:
        return []
    
    async def check_data_freshness(self) -> list[DataFreshnessReport]:
        return [
            DataFreshnessReport(
                source="NSE Constituents",
                last_updated=date.today(),
                is_stale=True,
                staleness_threshold_days=7
            )
        ]
