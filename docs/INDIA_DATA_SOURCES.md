# India Data Sources

## Overview

This document catalogs Tier-1 data sources for Indian equity markets. All sources are official regulatory or exchange sources. Third-party aggregators are excluded to ensure data provenance.

## Tier-1 Sources

### 1. National Stock Exchange (NSE)

**Website**: https://www.nseindia.com

| Data Type | Public Access | URL/Method |
|-----------|---------------|------------|
| Nifty 50 Constituents | Yes | https://www.nseindia.com/market-data/live-equity-market → Nifty 50 |
| Index Factsheets | Yes | https://www.niftyindices.com/reports/index-factsheet |
| End-of-day Prices | Yes | Historical data section (delayed) |
| Corporate Actions | Yes | https://www.nseindia.com/companies-listing/corporate-filings-actions |
| F&O Data | Yes | https://www.nseindia.com/market-data/equity-derivatives |
| Real-time Quotes | **Licensed** | NSE Data & Analytics subscription required |

**NSE Data & Analytics**: https://www.nsedata.com/
- Licensed feeds for real-time and tick data
- Not used in Phase 0 (paper trading with delayed data only)

### 2. Bombay Stock Exchange (BSE)

**Website**: https://www.bseindia.com

| Data Type | Public Access | URL/Method |
|-----------|---------------|------------|
| Company Information | Yes | https://www.bseindia.com/stock-share-price/ |
| Corporate Announcements | Yes | https://www.bseindia.com/corporates/ann.aspx |
| Financial Results | Yes | Available via company pages |
| Historical Prices | Yes | https://www.bseindia.com/markets/equity/EQReports/StockPrcHistori.aspx |

### 3. Securities and Exchange Board of India (SEBI)

**Website**: https://www.sebi.gov.in

| Data Type | Public Access | URL/Method |
|-----------|---------------|------------|
| Regulatory Orders | Yes | https://www.sebi.gov.in/enforcement/orders.html |
| SAST Disclosures | Yes | https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=5&ssid=56 |
| Mutual Fund Data | Yes | https://www.sebi.gov.in/statistics/mutual-fund.html |
| Insider Trading | Yes | https://www.sebi.gov.in/sebiweb/home/HomeAction.do?doListing=yes&sid=5&ssid=52 |
| FII/FPI Data | Yes | Via depositories |

### 4. Ministry of Corporate Affairs (MCA)

**Website**: https://www.mca.gov.in

| Data Type | Public Access | URL/Method |
|-----------|---------------|------------|
| Company Master Data | Yes (fee) | MCA21 Portal |
| Director Details | Yes (fee) | DIN search |
| Charge Registry | Yes | https://www.mca.gov.in/mcafoportal/viewChargesDetails.do |
| Annual Returns | Yes (fee) | Company search |

**Note**: MCA data requires login and may have per-document fees.

### 5. Reserve Bank of India (RBI)

**Website**: https://www.rbi.org.in

| Data Type | Public Access | URL/Method |
|-----------|---------------|------------|
| Interest Rates | Yes | https://www.rbi.org.in/Scripts/PublicationsView.aspx |
| Monetary Policy | Yes | https://www.rbi.org.in/Scripts/MonetaryPolicyView.aspx |
| Currency Rates | Yes | https://www.rbi.org.in/Scripts/ReferenceRateArchive.aspx |
| Bank Regulations | Yes | Circulars and notifications |

## Data Quality Considerations

### Publicly Available (Free)
- End-of-day prices (15-20 minute delay typical)
- Index constituents and factsheets
- Corporate filings and announcements
- Regulatory orders and disclosures

### Requires Subscription/License
- Real-time tick data
- Level 2 order book
- Historical tick data
- Co-location services

### Requires Fees
- MCA company documents
- Bulk data downloads (some exchanges)

## Scraping Policy

**Important**: Many Indian exchanges have terms of service that restrict automated scraping. For Phase 0:

1. Use only published APIs where available
2. Respect rate limits and robots.txt
3. Cache data appropriately
4. Consider official data subscriptions for production

## Future: USA Data Sources (Documentation Only)

### Alpaca Markets
**Website**: https://alpaca.markets

- Paper trading API available
- Real-time and historical data included
- No live trading in Phase 0

This will be implemented in a future phase. See [ROADMAP.md](./ROADMAP.md).

## Data Refresh Frequency (Phase 0)

| Data Type | Refresh Frequency |
|-----------|-------------------|
| Nifty 50 Constituents | Weekly (or on rebalance) |
| Sector Weights | Monthly |
| Corporate Actions | Daily |
| Price Data | Not implemented (no live prices in Phase 0) |

## References

- NSE India: https://www.nseindia.com
- BSE India: https://www.bseindia.com
- SEBI: https://www.sebi.gov.in
- MCA: https://www.mca.gov.in
- RBI: https://www.rbi.org.in
- Nifty Indices: https://www.niftyindices.com
