import Link from 'next/link'

export default function MarketsPage() {
  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>AI Trading Platform</h1>
        <p style={{ color: 'var(--secondary)', marginTop: '0.5rem' }}>
          India + USA AI trading research &amp; paper-trading
        </p>
      </header>

      <nav style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <Link href="/" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--card-bg)', 
          borderRadius: '0.375rem',
          border: '1px solid var(--border)',
          textDecoration: 'none'
        }}>
          Overview
        </Link>
        <Link href="/markets" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--primary)', 
          color: 'white', 
          borderRadius: '0.375rem',
          textDecoration: 'none'
        }}>
          Markets
        </Link>
        <Link href="/opportunities" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--card-bg)', 
          borderRadius: '0.375rem',
          border: '1px solid var(--border)',
          textDecoration: 'none'
        }}>
          Opportunities
        </Link>
        <Link href="/agents" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--card-bg)', 
          borderRadius: '0.375rem',
          border: '1px solid var(--border)',
          textDecoration: 'none'
        }}>
          Agents
        </Link>
        <Link href="/risk" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--card-bg)', 
          borderRadius: '0.375rem',
          border: '1px solid var(--border)',
          textDecoration: 'none'
        }}>
          Risk
        </Link>
      </nav>

      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Markets - Nifty 50</h2>

        <div style={{ 
          padding: '1rem', 
          background: 'rgba(245, 158, 11, 0.1)', 
          border: '1px solid var(--warning)',
          borderRadius: '0.5rem',
          marginBottom: '2rem'
        }}>
          <p style={{ fontWeight: 'bold', color: 'var(--warning)' }}>
            ⚠️ EXAMPLE DATA
          </p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            No live prices in Phase 0. Sector weights are placeholders from example data.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Universe
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Nifty 50</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              50 constituents
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Sectors
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>14</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              GICS classification
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Data Source
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>NSE</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              Tier-1 official
            </p>
          </div>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Sector Breakdown</h3>

        <div style={{ 
          background: 'var(--card-bg)', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border)',
          overflow: 'hidden'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--border)' }}>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.875rem' }}>Sector</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.875rem' }}>Weight</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.875rem' }}>Stocks</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Financial Services</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--warning)' }}>EXAMPLE: 37.2%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>10</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Information Technology</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--warning)' }}>EXAMPLE: 13.5%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>5</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Oil Gas &amp; Consumable Fuels</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--warning)' }}>EXAMPLE: 12.1%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>4</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Fast Moving Consumer Goods</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--warning)' }}>EXAMPLE: 8.4%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>5</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Automobile</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right', color: 'var(--warning)' }}>EXAMPLE: 7.2%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>6</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem 1rem' }} colSpan={3}>
                  <em style={{ color: 'var(--secondary)', fontSize: '0.875rem' }}>
                    + 9 more sectors (see sector_map.json)
                  </em>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--secondary)' }}>
          Data source: <code>universe/nifty50.csv</code> and <code>universe/sector_map.json</code>
        </p>
      </section>
    </main>
  )
}
