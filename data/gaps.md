# Data Gaps Analysis

**Owner**: NSE Scanner Agent

This document catalogs the gaps between publicly available data and licensed/premium data feeds, specifically for Indian equity markets.

## Overview

For Phase 0 (paper trading), we rely exclusively on publicly available data from Tier-1 sources. This document identifies what data is available publicly versus what requires paid subscriptions or licenses.

## Data Categories

### 1. Price Data

| Data Type | Public Access | Licensed Access | Gap Impact |
|-----------|---------------|-----------------|------------|
| Real-time quotes | ❌ No | NSE Data & Analytics | Cannot execute live signals |
| 15-min delayed | ✅ Yes (website) | - | Acceptable for paper trading |
| End-of-day OHLCV | ✅ Yes | - | Sufficient for swing trading research |
| Historical tick data | ❌ No | NSE archives | Cannot backtest intraday strategies |
| Level 2 (order book) | ❌ No | NSE Data & Analytics | Cannot assess liquidity precisely |

**Mitigation**: Phase 0 uses delayed/EOD data only. Technical analysis agent is stubbed.

### 2. Index Data

| Data Type | Public Access | Licensed Access | Gap Impact |
|-----------|---------------|-----------------|------------|
| Constituent list | ✅ Yes | - | None |
| Sector weights | ✅ Yes (factsheet) | - | None (monthly refresh) |
| Rebalance dates | ✅ Yes (announcements) | - | None |
| Intraday index value | ❌ No | NSE Data & Analytics | Cannot track live index moves |

**Mitigation**: Use published factsheets, refresh monthly.

### 3. Corporate Data

| Data Type | Public Access | Licensed Access | Gap Impact |
|-----------|---------------|-----------------|------------|
| Quarterly results | ✅ Yes (BSE/NSE) | - | None |
| Annual reports | ✅ Yes | - | None |
| Corporate actions | ✅ Yes | - | None |
| Shareholding pattern | ✅ Yes | - | None |
| Insider trading | ✅ Yes (SEBI) | - | None |
| Credit ratings | ⚠️ Partial | Rating agency subs | Manual lookup needed |

**Mitigation**: Scrape official exchange filings. Manual review for credit ratings.

### 4. MCA Data

| Data Type | Public Access | Licensed Access | Gap Impact |
|-----------|---------------|-----------------|------------|
| Company master data | ⚠️ Fee per doc | Bulk subscription | Cost per lookup |
| Director details | ⚠️ Fee per doc | Bulk subscription | Cost per lookup |
| Charge registry | ✅ Yes | - | None |
| Related party transactions | ⚠️ In annual reports | - | Manual extraction |

**Mitigation**: Limit MCA lookups to high-confidence opportunities. Use free charge registry.

### 5. F&O Data

| Data Type | Public Access | Licensed Access | Gap Impact |
|-----------|---------------|-----------------|------------|
| F&O lot sizes | ✅ Yes | - | None |
| OI data (EOD) | ✅ Yes | - | None |
| OI data (real-time) | ❌ No | NSE Data & Analytics | Cannot track live OI changes |
| Option chain | ✅ Yes (delayed) | - | Acceptable for reference |

**Mitigation**: Use EOD OI data for liquidity assessment.

## Tier-1 Source Summary

### NSE India (https://www.nseindia.com)

**Publicly Available**:
- Market data page (delayed quotes)
- Historical data downloads
- Corporate actions
- F&O lot sizes and OI
- Bulk/block deals
- Indices factsheets

**Requires License (NSE Data & Analytics - https://www.nsedata.com)**:
- Real-time tick data
- Historical tick archives
- Level 2 order book
- Co-location services
- API access for real-time

**Scraping Considerations**:
- NSE website has anti-bot measures
- Rate limiting is aggressive
- Consider official data products for production

### BSE India (https://www.bseindia.com)

**Publicly Available**:
- Company information pages
- Financial results (PDFs/HTML)
- Corporate announcements
- Historical prices
- Shareholding patterns

**Requires License**:
- Real-time data feeds
- Bulk historical downloads

### SEBI (https://www.sebi.gov.in)

**Publicly Available**:
- All regulatory orders
- SAST disclosures
- Insider trading reports
- Mutual fund data
- FII/FPI data

**No Licensed Products** (fully public regulator)

### MCA (https://www.mca.gov.in)

**Publicly Available**:
- Company search (basic info)
- Charge registry

**Fee-Based**:
- Detailed company documents (₹50-500 per document)
- Director reports
- Annual returns

### RBI (https://www.rbi.org.in)

**Publicly Available**:
- All data is public
- Interest rates
- Monetary policy
- Exchange rates
- Banking statistics

## API Availability

| Source | Public API | Notes |
|--------|------------|-------|
| NSE | ❌ No | Website only, anti-scraping |
| BSE | ⚠️ Limited | Some endpoints work |
| SEBI | ❌ No | Website only |
| MCA | ❌ No | Portal only |
| RBI | ⚠️ Limited | DBIE portal has some |

## Workarounds for Phase 0

1. **No Real-time Prices**: 
   - Use delayed data from website
   - Technical Analyst agent is stubbed
   - No live trading (paper only)

2. **No Historical Tick Data**:
   - Cannot backtest intraday strategies
   - Focus on swing/positional analysis
   - Use EOD data for trend analysis

3. **No Level 2 Data**:
   - Estimate liquidity from daily volumes
   - Use F&O status as liquidity proxy
   - Conservative position sizing

4. **MCA Document Fees**:
   - Limit lookups to final candidates
   - Use free charge registry first
   - Manual review for high-conviction ideas

## Data Quality Checklist

Before using any data, verify:

- [ ] Source is Tier-1 (NSE, BSE, SEBI, MCA, RBI)
- [ ] Data timestamp is known
- [ ] Data freshness is acceptable
- [ ] Any transformations are documented
- [ ] Caching policy is defined

## Future: Premium Data Sources

When budget allows, consider:

1. **NSE Data & Analytics** - Real-time feeds
2. **BSE Data Products** - Alternative real-time
3. **MCA Bulk Subscription** - Reduce per-doc costs
4. **Third-party Aggregators** - Last resort (verify Tier-1 sourcing)

## References

- [INDIA_DATA_SOURCES.md](../docs/INDIA_DATA_SOURCES.md) - Detailed source catalog
- [ARCHITECTURE.md](../docs/ARCHITECTURE.md) - System design
- [ROADMAP.md](../docs/ROADMAP.md) - Phase planning
