import Link from 'next/link'

export default function OpportunitiesPage() {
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
          background: 'var(--card-bg)', 
          borderRadius: '0.375rem',
          border: '1px solid var(--border)',
          textDecoration: 'none'
        }}>
          Markets
        </Link>
        <Link href="/opportunities" style={{ 
          padding: '0.5rem 1rem', 
          background: 'var(--primary)', 
          color: 'white', 
          borderRadius: '0.375rem',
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
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Trading Opportunities</h2>

        <div style={{ 
          padding: '1rem', 
          background: 'rgba(245, 158, 11, 0.1)', 
          border: '1px solid var(--warning)',
          borderRadius: '0.5rem',
          marginBottom: '2rem'
        }}>
          <p style={{ fontWeight: 'bold', color: 'var(--warning)' }}>
            ⚠️ Phase 0 - No Signals
          </p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Agents are stubbed in Phase 0. No trading signals are generated. This page will display opportunities once agents are implemented.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{ 
            padding: '1rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>0</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Active Signals</p>
          </div>
          <div style={{ 
            padding: '1rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>0</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Buy Signals</p>
          </div>
          <div style={{ 
            padding: '1rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--danger)' }}>0</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Sell Signals</p>
          </div>
          <div style={{ 
            padding: '1rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)',
            textAlign: 'center'
          }}>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>0</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)' }}>Vetoed</p>
          </div>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Signal Queue</h3>

        <div style={{ 
          padding: '3rem',
          background: 'var(--card-bg)', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border)',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</p>
          <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>No Signals</p>
          <p style={{ color: 'var(--secondary)', fontSize: '0.875rem' }}>
            Trading signals will appear here once agents are implemented and running.
          </p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Signal Pipeline</h3>
          <div style={{ 
            padding: '1.5rem',
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <ol style={{ marginLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <strong>Agents Scan</strong> - NSE Scanner, Fundamental Screener, Market Research
              </li>
              <li>
                <strong>Candidates Identified</strong> - Multibagger Hunter applies DISQUALIFY rules
              </li>
              <li>
                <strong>Technical Validation</strong> - Technical Analyst confirms setup (future)
              </li>
              <li>
                <strong>Risk Check</strong> - Trading Risk agent approves or vetoes
              </li>
              <li>
                <strong>Signal Published</strong> - Approved signals appear in queue
              </li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  )
}
