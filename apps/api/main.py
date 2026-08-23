"""
AI Trading Platform - FastAPI Backend
Owner: API Service

Phase 0 scaffold with stub endpoints. No live data, no trading.
"""

from datetime import datetime
from typing import Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="AI Trading Platform API",
    description="India + USA AI trading research and paper-trading API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    status: str
    timestamp: str
    version: str
    phase: str


class ConstituentResponse(BaseModel):
    symbol: str
    company_name: str
    industry: str


class UniverseResponse(BaseModel):
    index: str
    as_of_date: str
    source: str
    constituents: list[ConstituentResponse]
    note: str


class SignalResponse(BaseModel):
    signals: list[dict]
    note: str


class RiskStatusResponse(BaseModel):
    overall_status: str
    emergency_stop: bool
    limits: dict
    vetoes_today: int
    note: str


@app.get("/health", response_model=HealthResponse, tags=["System"])
async def health_check():
    """
    Health check endpoint.
    
    Returns API status and version information.
    """
    return HealthResponse(
        status="healthy",
        timestamp=datetime.utcnow().isoformat() + "Z",
        version="0.1.0",
        phase="Phase 0 - Scaffold"
    )


@app.get("/v1/universe/nifty50", response_model=UniverseResponse, tags=["Universe"])
async def get_nifty50():
    """
    Get Nifty 50 constituents.
    
    Returns the list of Nifty 50 index constituents.
    Data sourced from NSE Indices (static file in Phase 0).
    
    NOTE: This is EXAMPLE DATA from the scaffold.
    Prices are NOT included - symbols only.
    """
    constituents = [
        ConstituentResponse(symbol="RELIANCE", company_name="Reliance Industries Ltd.", industry="Oil Gas & Consumable Fuels"),
        ConstituentResponse(symbol="TCS", company_name="Tata Consultancy Services Ltd.", industry="Information Technology"),
        ConstituentResponse(symbol="HDFCBANK", company_name="HDFC Bank Ltd.", industry="Financial Services"),
        ConstituentResponse(symbol="INFY", company_name="Infosys Ltd.", industry="Information Technology"),
        ConstituentResponse(symbol="ICICIBANK", company_name="ICICI Bank Ltd.", industry="Financial Services"),
    ]
    
    return UniverseResponse(
        index="NIFTY50",
        as_of_date="2024-01-01",
        source="NSE Indices - https://www.niftyindices.com",
        constituents=constituents,
        note="EXAMPLE DATA - Showing 5 of 50 constituents. Full list in universe/nifty50.csv"
    )


@app.get("/v1/signals", response_model=SignalResponse, tags=["Signals"])
async def get_signals():
    """
    Get trading signals from agents.
    
    Returns trading signals that have passed risk checks.
    
    NOTE: Phase 0 - All agents are stubbed, no signals generated.
    """
    return SignalResponse(
        signals=[],
        note="Phase 0 - No signals. Agents are stubbed."
    )


@app.get("/v1/risk/status", response_model=RiskStatusResponse, tags=["Risk"])
async def get_risk_status():
    """
    Get current risk status.
    
    Returns risk metrics, limit utilization, and emergency stop status.
    
    NOTE: Phase 0 - All values are defaults (no positions).
    """
    return RiskStatusResponse(
        overall_status="SAFE",
        emergency_stop=False,
        limits={
            "single_stock_position": {"limit_pct": 5.0, "current_pct": 0.0, "status": "OK"},
            "sector_concentration": {"limit_pct": 25.0, "current_pct": 0.0, "status": "OK"},
            "single_trade_size": {"limit_pct": 2.0, "current_pct": 0.0, "status": "OK"},
            "daily_loss": {"limit_pct": 2.0, "current_pct": 0.0, "status": "OK"},
            "max_drawdown": {"limit_pct": 15.0, "current_pct": 0.0, "status": "OK"},
        },
        vetoes_today=0,
        note="Phase 0 - EXAMPLE DATA. No positions, all limits at zero."
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
