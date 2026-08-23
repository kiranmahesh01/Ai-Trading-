"""
Trading Risk Agent

Owner: Risk management and trade VETO authority

Has ABSOLUTE VETO POWER over all trading decisions.
See docs/RISK_POLICY.md for complete policy documentation.

VETO Rules (trade rejected if ANY apply):
1. F&O Liquidity: Stock not in F&O segment = flag for review
2. Low Volume: Avg. daily value < ₹10 Cr = REJECT
3. UNCONFIRMED-only Thesis: Trade based solely on UNCONFIRMED research = REJECT
4. Position Limit: Single position > 5% of portfolio = REJECT
5. Sector Concentration: Single sector > 25% of portfolio = REJECT
6. Daily Loss Kill: Daily loss > 2% of portfolio = HALT ALL TRADING
7. Emergency Stop: Manual kill switch = HALT ALL TRADING
"""

from typing import Protocol
from dataclasses import dataclass
from enum import Enum
from datetime import datetime


class VetoReason(Enum):
    FO_LIQUIDITY = "fo_liquidity"
    LOW_VOLUME = "low_volume"
    UNCONFIRMED_ONLY = "unconfirmed_only"
    POSITION_LIMIT = "position_limit"
    SECTOR_CONCENTRATION = "sector_concentration"
    DAILY_LOSS_KILL = "daily_loss_kill"
    EMERGENCY_STOP = "emergency_stop"
    NO_THESIS = "no_thesis"
    STALE_RESEARCH = "stale_research"


@dataclass
class RiskCheckResult:
    trade_id: str
    symbol: str
    approved: bool
    vetoed: bool
    veto_reasons: list[VetoReason]
    warnings: list[str]
    checked_at: datetime


@dataclass
class PortfolioRiskMetrics:
    total_value: float
    cash_value: float
    cash_ratio: float
    largest_position_pct: float
    largest_sector_pct: float
    daily_pnl_pct: float
    weekly_pnl_pct: float
    drawdown_pct: float
    var_95: float | None


@dataclass
class RiskStatus:
    overall_status: str
    emergency_stop_active: bool
    emergency_stop_reason: str | None
    daily_loss_halt: bool
    limits: dict[str, dict]
    vetoes_today: int
    last_veto_reason: VetoReason | None


class TradingRiskAgent(Protocol):
    """Trading Risk Agent Interface
    
    Has VETO POWER over all trading decisions.
    
    See docs/RISK_POLICY.md for complete policy documentation.
    """
    
    async def check_trade(self, signal: dict) -> RiskCheckResult:
        """Validate a trade signal against risk policy.
        
        Checks all veto rules and returns approval or rejection.
        
        Args:
            signal: Trading signal from another agent
            
        Returns:
            Risk check result with approval/veto status
        """
        ...
    
    async def get_portfolio_risk(self) -> PortfolioRiskMetrics:
        """Get current portfolio risk metrics.
        
        Returns:
            Portfolio-level risk metrics
        """
        ...
    
    async def activate_emergency_stop(self, reason: str) -> None:
        """Activate emergency stop - halts all trading.
        
        Args:
            reason: Reason for emergency stop
        """
        ...
    
    async def deactivate_emergency_stop(self, confirm: bool) -> bool:
        """Deactivate emergency stop.
        
        Requires explicit confirmation.
        
        Args:
            confirm: Must be True to deactivate
            
        Returns:
            True if deactivated, False otherwise
        """
        ...
    
    async def get_risk_status(self) -> RiskStatus:
        """Get current risk status and limits.
        
        Returns:
            Current risk status including limits and halt states
        """
        ...


class TradingRiskAgentStub:
    """Stub implementation of Trading Risk Agent.
    
    Phase 0: Returns safe defaults (no positions, all limits OK).
    """
    
    def __init__(self):
        self._emergency_stop = False
        self._emergency_stop_reason: str | None = None
        self._vetoes_today = 0
    
    async def check_trade(self, signal: dict) -> RiskCheckResult:
        return RiskCheckResult(
            trade_id="STUB-001",
            symbol=signal.get("symbol", "UNKNOWN"),
            approved=False,
            vetoed=True,
            veto_reasons=[],
            warnings=["STUB: All trades vetoed in Phase 0 - no trading"],
            checked_at=datetime.utcnow()
        )
    
    async def get_portfolio_risk(self) -> PortfolioRiskMetrics:
        return PortfolioRiskMetrics(
            total_value=1000000.0,
            cash_value=1000000.0,
            cash_ratio=1.0,
            largest_position_pct=0.0,
            largest_sector_pct=0.0,
            daily_pnl_pct=0.0,
            weekly_pnl_pct=0.0,
            drawdown_pct=0.0,
            var_95=None
        )
    
    async def activate_emergency_stop(self, reason: str) -> None:
        self._emergency_stop = True
        self._emergency_stop_reason = reason
    
    async def deactivate_emergency_stop(self, confirm: bool) -> bool:
        if confirm:
            self._emergency_stop = False
            self._emergency_stop_reason = None
            return True
        return False
    
    async def get_risk_status(self) -> RiskStatus:
        return RiskStatus(
            overall_status="SAFE",
            emergency_stop_active=self._emergency_stop,
            emergency_stop_reason=self._emergency_stop_reason,
            daily_loss_halt=False,
            limits={
                "single_stock_position": {"limit_pct": 5.0, "current_pct": 0.0, "status": "OK"},
                "sector_concentration": {"limit_pct": 25.0, "current_pct": 0.0, "status": "OK"},
                "single_trade_size": {"limit_pct": 2.0, "current_pct": 0.0, "status": "OK"},
                "daily_loss": {"limit_pct": 2.0, "current_pct": 0.0, "status": "OK"},
                "max_drawdown": {"limit_pct": 15.0, "current_pct": 0.0, "status": "OK"},
            },
            vetoes_today=self._vetoes_today,
            last_veto_reason=None
        )
