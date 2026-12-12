import { useState } from 'react'

const watchlist = [
  { symbol: 'AAPL', name: 'Apple Inc.', market: 'NASDAQ', initials: 'A' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', market: 'NASDAQ', initials: 'N' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', market: 'NASDAQ', initials: 'M' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', market: 'NASDAQ', initials: 'T' },
]

function openStock(stockName) {
  const query = new URLSearchParams({ stock_name: stockName })
  window.location.assign(`/detail?${query.toString()}`)
}

function Dashboard() {
  const [search, setSearch] = useState('')

  function handleSearch(event) {
    event.preventDefault()
    const stockName = search.trim()
    if (stockName) openStock(stockName)
  }

  return (
    <main className="market-home">
      <header className="market-topbar">
        <a className="brand market-brand" href="/dashboard" aria-label="Marketlens dashboard">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 22.5 12 15l5 4 10-11" />
              <path d="M19.5 8H27v7.5" />
            </svg>
          </span>
          <span>market<span className="brand-light">lens</span></span>
        </a>
        <a className="market-account" href="/login"><span className="account-avatar">M</span><span>My account</span><span aria-hidden="true">⌄</span></a>
      </header>

      <div className="market-content">
        <section className="market-welcome">
          <span className="market-eyebrow"><span className="live-dot" /> YOUR MARKET, IN FOCUS</span>
          <h1>Find your next <span>opportunity.</span></h1>
          <p>Search a company or ticker to explore its market outlook and analysis.</p>
          <form className="stock-search" onSubmit={handleSearch}>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
              aria-label="Search stocks"
              placeholder="Search stocks by company or ticker"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit" disabled={!search.trim()}>Analyze <span aria-hidden="true">→</span></button>
          </form>
          <div className="search-hint"><span aria-hidden="true">↵</span> Enter a company name or ticker symbol</div>
        </section>

        <section className="watchlist-section" aria-labelledby="watchlist-title">
          <div className="watchlist-intro">
            <div>
              <span className="market-eyebrow">YOUR SHORTLIST</span>
              <h2 id="watchlist-title">Watchlist</h2>
              <p>Select a company to view its recommendation and analysis.</p>
            </div>
            <span className="watchlist-count">{watchlist.length} stocks <span aria-hidden="true">↗</span></span>
          </div>
          <div className="watchlist-grid">
            {watchlist.map((stock, index) => (
              <button
                className="watchlist-stock"
                key={stock.symbol}
                onClick={() => openStock(stock.symbol)}
                type="button"
              >
                <span className={`company-mark company-mark--${index + 1}`}>{stock.initials}</span>
                <span className="company-copy">
                  <strong>{stock.name}</strong>
                  <span>{stock.symbol}<i aria-hidden="true">·</i>{stock.market}</span>
                </span>
                <span className="stock-open" aria-label={`View ${stock.name}`}>↗</span>
              </button>
            ))}
          </div>
          <p className="market-disclaimer">Analysis is for educational purposes only and is not financial advice.</p>
        </section>
      </div>
    </main>
  )
}

export default Dashboard
