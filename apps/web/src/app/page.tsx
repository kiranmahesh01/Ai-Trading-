import Link from 'next/link'

export default function Home() {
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
          background: 'var(--primary)', 
          color: 'white', 
          borderRadius: '0.375rem',
          textDecoration: 'none'
        }}>
          Overview
        </Link>
        <Link href="/markets" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--card-bg)', 
          borderRadius: '0.375rem',
          border: '1px solid var(--border)',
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
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Dashboard Overview</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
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
              Portfolio Value
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              ₹10,00,000
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--warning)', marginTop: '0.25rem' }}>
              EXAMPLE DATA - Paper Trading
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Today&apos;s P&amp;L
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success)' }}>
              +₹0.00
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--warning)', marginTop: '0.25rem' }}>
              EXAMPLE DATA - Paper Trading
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Active Agents
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              0 / 6
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              Phase 0: Agents stubbed
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Risk Status
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success)' }}>
              SAFE
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              All limits within bounds
            </p>
          </div>
        </div>

        <div style={{ 
          padding: '1rem', 
          background: 'rgba(245, 158, 11, 0.1)', 
          border: '1px solid var(--warning)',
          borderRadius: '0.5rem',
          marginBottom: '2rem'
        }}>
          <p style={{ fontWeight: 'bold', color: 'var(--warning)' }}>
            ⚠️ Phase 0 - Scaffold Only
          </p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            This is a development scaffold. No live data, no real trading. All numbers shown are EXAMPLE DATA for UI demonstration purposes only.
          </p>
        </div>

        <div style={{ 
          padding: '1.5rem', 
          background: 'var(--card-bg)', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border)'
        }}>
          <h3 style={{ marginBottom: '1rem' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>
              <a href="https://www.nseindia.com" target="_blank" rel="noopener noreferrer">
                NSE India →
              </a>
            </li>
            <li>
              <a href="https://www.bseindia.com" target="_blank" rel="noopener noreferrer">
                BSE India →
              </a>
            </li>
            <li>
              <a href="https://www.niftyindices.com" target="_blank" rel="noopener noreferrer">
                Nifty Indices →
              </a>
            </li>
          </ul>
        </div>
      </section>

      <footer style={{ 
        marginTop: '3rem', 
        paddingTop: '1rem', 
        borderTop: '1px solid var(--border)',
        color: 'var(--secondary)',
        fontSize: '0.875rem'
      }}>
        <p>AI Trading Platform - Phase 0 Scaffold</p>
        <p>Paper trading only. No guaranteed returns. Not financial advice.</p>
      </footer>
    </main>
  )
}
