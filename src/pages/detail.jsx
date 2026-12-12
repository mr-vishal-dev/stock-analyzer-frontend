import { useEffect, useState } from 'react'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000')
  .replace(/\/api\/?$/, '')
  .replace(/\/$/, '')

function getAnalysis(payload) {
  let result = payload?.message?.message ?? payload?.message ?? payload
  if (typeof result === 'string') {
    try {
      result = JSON.parse(result)
    } catch {
      throw new Error(result || 'The analysis response was not in a recognized format.')
    }
  }
  if (!result || typeof result !== 'object') {
    throw new Error('The analysis response was empty or invalid.')
  }
  return result
}

function InsightList({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <ul className="compact-list">
      {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
    </ul>
  )
}

function Detail() {
  const stockName = new URLSearchParams(window.location.search).get('stock_name')?.trim() || ''
  const [analysis, setAnalysis] = useState(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isCurrent = true

    async function loadAnalysis() {
      if (!stockName) {
        setError('No stock was selected. Return to your dashboard and choose a stock to analyze.')
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch(`${apiBaseUrl}/api/stock/recommend/`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stock_name: stockName }),
        })
        const payload = await response.json()
        if (!response.ok) {
          const message = payload?.message
          throw new Error(typeof message === 'string' ? message : `Unable to load analysis (${response.status}).`)
        }

        const result = getAnalysis(payload)
        if (result.success === false) {
          throw new Error(result.message || 'The analysis service could not analyze this stock.')
        }
        if (isCurrent) setAnalysis(result)
      } catch (requestError) {
        if (isCurrent) {
          setError(requestError instanceof Error ? requestError.message : 'Unable to load stock analysis. Please try again.')
        }
      } finally {
        if (isCurrent) setIsLoading(false)
      }
    }

    loadAnalysis()
    return () => { isCurrent = false }
  }, [stockName])

  const fundamentals = analysis?.fundamental_analysis || {}
  const recommendationClass = String(analysis?.recommendation || 'review').toLowerCase().replace(/[^a-z]+/g, '-')

  return (
    <main className="detail-page">
      <header className="detail-topbar">
        <a className="brand market-brand" href="/dashboard" aria-label="Marketlens dashboard">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 22.5 12 15l5 4 10-11" />
              <path d="M19.5 8H27v7.5" />
            </svg>
          </span>
          <span>market<span className="brand-light">lens</span></span>
        </a>
        <a className="back-link" href="/dashboard"><span aria-hidden="true">←</span> Watchlist</a>
      </header>

      <div className="detail-content">
        {isLoading ? (
          <section className="detail-state" aria-live="polite">
            <span className="loading-spinner" />
            <h1>Loading stock analysis</h1>
            <p>Fetching the latest available analysis for {stockName}.</p>
          </section>
        ) : error ? (
          <section className="detail-state detail-state--error" role="alert">
            <span className="state-icon">!</span>
            <span className="market-eyebrow">ANALYSIS UNAVAILABLE</span>
            <h1>We couldn’t load this stock.</h1>
            <p>{error}</p>
            <a className="detail-primary-button" href="/dashboard">Return to dashboard <span aria-hidden="true">→</span></a>
          </section>
        ) : analysis ? (
          <>
            <section className="detail-asset-header">
              <div className="asset-identity">
                <span className="asset-monogram">{(analysis.stock_name || stockName).slice(0, 1)}</span>
                <div>
                  <span className="market-eyebrow">STOCK ANALYSIS</span>
                  <h1>{analysis.stock_name || stockName}</h1>
                  <p>{analysis.company_overview || 'Company analysis and market outlook'}</p>
                </div>
              </div>
              <span className="analysis-status"><span className="live-dot" /> Analysis ready</span>
            </section>

            <section className="analysis-summary" aria-label="Recommendation summary">
              <article className={`recommendation-panel recommendation-panel--${recommendationClass}`}>
                <div className="recommendation-label">
                  <span>RECOMMENDATION</span>
                  <span className="recommendation-tag">EDUCATIONAL</span>
                </div>
                <strong>{analysis.recommendation || 'Further analysis'}</strong>
                <p>{analysis.reason_for_recommendation || 'No recommendation rationale was provided.'}</p>
              </article>
              <article className="summary-metric">
                <span>MARKET OUTLOOK</span>
                <strong>{analysis.market_outlook || '—'}</strong>
              </article>
              <article className="summary-metric">
                <span>RISK LEVEL</span>
                <strong>{analysis.risk_level || '—'}</strong>
              </article>
              <article className="summary-metric">
                <span>SUITABILITY</span>
                <strong>{analysis.investment_suitability || '—'}</strong>
              </article>
            </section>

            <div className="analysis-layout">
              <div className="analysis-primary">
                <section className="analysis-panel fundamentals-panel">
                  <div className="panel-heading">
                    <div><span className="market-eyebrow">BUSINESS SNAPSHOT</span><h2>Fundamental analysis</h2></div>
                    <span className="panel-icon" aria-hidden="true">▤</span>
                  </div>
                  {fundamentals.business_performance && <p className="performance-summary">{fundamentals.business_performance}</p>}
                  <div className="insight-columns">
                    <div className="compact-insight compact-insight--positive">
                      <h3><span aria-hidden="true">↗</span> Growth opportunities</h3>
                      <InsightList items={fundamentals.growth_opportunities} />
                    </div>
                    <div className="compact-insight compact-insight--caution">
                      <h3><span aria-hidden="true">!</span> Risk factors</h3>
                      <InsightList items={fundamentals.risk_factors} />
                    </div>
                  </div>
                </section>

                {analysis.key_observations?.length > 0 && (
                  <section className="analysis-panel observations-panel">
                    <div className="panel-heading">
                      <div><span className="market-eyebrow">KEY TAKEAWAYS</span><h2>Observations</h2></div>
                      <span className="observation-count">{analysis.key_observations.length}</span>
                    </div>
                    <InsightList items={analysis.key_observations} />
                  </section>
                )}
              </div>

              <aside className="analysis-secondary">
                <section className="analysis-panel technical-panel">
                  <div className="panel-heading">
                    <div><span className="market-eyebrow">PRICE ACTION</span><h2>Technical signals</h2></div>
                    <span className="panel-icon" aria-hidden="true">⌁</span>
                  </div>
                  <div className="signal-row">
                    <span>Trend</span><strong>{analysis.technical_analysis?.trend || 'Not available'}</strong>
                  </div>
                  <div className="signal-row">
                    <span>Momentum</span><strong>{analysis.technical_analysis?.momentum || 'Not available'}</strong>
                  </div>
                </section>

                {analysis.data_limitations?.length > 0 && (
                  <section className="analysis-panel limitations-panel">
                    <div className="panel-heading">
                      <div><span className="market-eyebrow">COVERAGE</span><h2>Data limitations</h2></div>
                      <span className="panel-icon" aria-hidden="true">i</span>
                    </div>
                    <InsightList items={analysis.data_limitations} />
                  </section>
                )}
              </aside>
            </div>

            <footer className="detail-disclaimer">{analysis.disclaimer || 'This information is for educational purposes only and is not financial advice.'}</footer>
          </>
        ) : null}
      </div>
    </main>
  )
}

export default Detail
