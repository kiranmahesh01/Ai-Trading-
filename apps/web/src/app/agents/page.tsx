import Link from 'next/link'

export default function AgentsPage() {
  const agents = [
    {
      name: 'NSE Scanner',
      status: 'STUB',
      description: 'Monitors NSE for constituent changes, corporate actions',
      owner: 'universe/nifty50.csv, sector_map.json, data/gaps.md'
    },
    {
      name: 'Fundamental Screener',
      status: 'STUB',
      description: 'Screens stocks based on fundamental metrics from official filings',
      owner: null
    },
    {
      name: 'Market Research',
      status: 'STUB',
      description: 'Aggregates news with CONFIRMED/UNCONFIRMED classification',
      owner: null
    },
    {
      name: 'Multibagger Hunter',
      status: 'STUB',
      description: 'Identifies high-growth potential with DISQUALIFY rules',
      owner: null
    },
    {
      name: 'Technical Analyst',
      status: 'STUB',
      description: 'Analyzes price action and indicators (no live data in Phase 0)',
      owner: null
    },
    {
      name: 'Trading Risk',
      status: 'STUB',
      description: 'VETO authority over all trades - enforces risk policy',
      owner: null
    }
  ]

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
          background: 'var(--primary)', 
          color: 'white', 
          borderRadius: '0.375rem',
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
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>AI Agents</h2>

        <div style={{ 
          padding: '1rem', 
          background: 'rgba(245, 158, 11, 0.1)', 
          border: '1px solid var(--warning)',
          borderRadius: '0.5rem',
          marginBottom: '2rem'
        }}>
          <p style={{ fontWeight: 'bold', color: 'var(--warning)' }}>
            ⚠️ Phase 0 - All Agents Stubbed
          </p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Agent interfaces are defined but implementations are stubs. See <code>docs/AGENTS.md</code> for specifications.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '1rem'
        }}>
          {agents.map((agent) => (
            <div key={agent.name} style={{ 
              padding: '1.5rem',
              background: 'var(--card-bg)', 
              borderRadius: '0.5rem',
              border: '1px solid var(--border)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <h3 style={{ fontWeight: 'bold' }}>{agent.name}</h3>
                <span style={{ 
                  padding: '0.25rem 0.5rem',
                  background: 'var(--secondary)',
                  color: 'white',
                  borderRadius: '0.25rem',
                  fontSize: '0.75rem',
                  fontWeight: 'bold'
                }}>
                  {agent.status}
                </span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
                {agent.description}
              </p>
              {agent.owner && (
                <p style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>
                  📁 Owns: {agent.owner}
                </p>
              )}
              {agent.name === 'Trading Risk' && (
                <p style={{ 
                  fontSize: '0.75rem', 
                  color: 'var(--danger)', 
                  fontWeight: 'bold',
                  marginTop: '0.5rem'
                }}>
                  🛡️ VETO POWER
                </p>
              )}
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Agent Status Legend</h3>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ 
                padding: '0.25rem 0.5rem',
                background: 'var(--success)',
                color: 'white',
                borderRadius: '0.25rem',
                fontSize: '0.75rem'
              }}>ACTIVE</span>
              <span style={{ fontSize: '0.875rem' }}>Running normally</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ 
                padding: '0.25rem 0.5rem',
                background: 'var(--warning)',
                color: 'white',
                borderRadius: '0.25rem',
                fontSize: '0.75rem'
              }}>PAUSED</span>
              <span style={{ fontSize: '0.875rem' }}>Temporarily stopped</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ 
                padding: '0.25rem 0.5rem',
                background: 'var(--danger)',
                color: 'white',
                borderRadius: '0.25rem',
                fontSize: '0.75rem'
              }}>ERROR</span>
              <span style={{ fontSize: '0.875rem' }}>Encountered error</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ 
                padding: '0.25rem 0.5rem',
                background: 'var(--secondary)',
                color: 'white',
                borderRadius: '0.25rem',
                fontSize: '0.75rem'
              }}>STUB</span>
              <span style={{ fontSize: '0.875rem' }}>Not implemented</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
