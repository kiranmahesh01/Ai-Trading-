import Link from 'next/link'

export default function RiskPage() {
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
          background: 'var(--primary)', 
          color: 'white', 
          borderRadius: '0.375rem',
          textDecoration: 'none'
        }}>
          Risk
        </Link>
      </nav>

      <section>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Risk Management</h2>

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
            border: '2px solid var(--success)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Overall Status
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success)' }}>
              ✓ SAFE
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              All limits within bounds
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Emergency Stop
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              INACTIVE
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              Trading allowed
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Daily Loss
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              0% / 2%
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--warning)', marginTop: '0.25rem' }}>
              EXAMPLE DATA
            </p>
          </div>

          <div style={{ 
            padding: '1.5rem', 
            background: 'var(--card-bg)', 
            borderRadius: '0.5rem',
            border: '1px solid var(--border)'
          }}>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
              Vetoes Today
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
              0
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginTop: '0.25rem' }}>
              No trades attempted
            </p>
          </div>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Position Limits</h3>

        <div style={{ 
          background: 'var(--card-bg)', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border)',
          overflow: 'hidden',
          marginBottom: '2rem'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--border)' }}>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'left', fontSize: '0.875rem' }}>Rule</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.875rem' }}>Limit</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right', fontSize: '0.875rem' }}>Current</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'center', fontSize: '0.875rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Single Stock Position</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>5%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>0%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center', color: 'var(--success)' }}>✓</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Sector Concentration</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>25%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>0%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center', color: 'var(--success)' }}>✓</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Single Trade Size</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>2%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>0%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center', color: 'var(--success)' }}>✓</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.75rem 1rem' }}>Daily Loss Limit</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>2%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>0%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center', color: 'var(--success)' }}>✓</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem 1rem' }}>Max Drawdown</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>15%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>0%</td>
                <td style={{ padding: '0.75rem 1rem', textAlign: 'center', color: 'var(--success)' }}>✓</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Veto Rules</h3>

        <div style={{ 
          padding: '1.5rem',
          background: 'var(--card-bg)', 
          borderRadius: '0.5rem',
          border: '1px solid var(--border)',
          marginBottom: '2rem'
        }}>
          <p style={{ marginBottom: '1rem', color: 'var(--secondary)', fontSize: '0.875rem' }}>
            The Trading Risk agent will automatically REJECT trades that trigger any of these rules:
          </p>
          <ul style={{ marginLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><strong>F&O Liquidity</strong> - Stock not in F&O segment (flagged, not auto-reject)</li>
            <li><strong>Low Volume</strong> - Avg. daily value &lt; ₹10 Cr</li>
            <li><strong>UNCONFIRMED-only Thesis</strong> - No CONFIRMED sources backing the trade</li>
            <li><strong>Position Limit</strong> - Single position &gt; 5% of portfolio</li>
            <li><strong>Sector Concentration</strong> - Single sector &gt; 25% of portfolio</li>
            <li><strong>Daily Loss Kill</strong> - Daily loss &gt; 2% triggers halt</li>
            <li><strong>Emergency Stop</strong> - Manual kill switch halts all activity</li>
          </ul>
        </div>

        <div style={{ 
          padding: '1rem', 
          background: 'rgba(239, 68, 68, 0.1)', 
          border: '1px solid var(--danger)',
          borderRadius: '0.5rem'
        }}>
          <h4 style={{ color: 'var(--danger)', fontWeight: 'bold', marginBottom: '0.5rem' }}>
            🛑 Emergency Stop
          </h4>
          <p style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
            Use this to immediately halt all trading activity. Requires manual confirmation to resume.
          </p>
          <button style={{
            padding: '0.75rem 1.5rem',
            background: 'var(--danger)',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            fontWeight: 'bold',
            cursor: 'not-allowed',
            opacity: 0.5
          }} disabled>
            EMERGENCY STOP (Disabled in Phase 0)
          </button>
        </div>

        <p style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--secondary)' }}>
          Full risk policy: <code>docs/RISK_POLICY.md</code>
        </p>
      </section>
    </main>
  )
}
