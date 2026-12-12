import { useState } from 'react'

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '')

function Brand({ compact = false }) {
  return (
    <a className={`brand${compact ? ' brand--compact' : ''}`} href="/login" aria-label="Marketlens home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path d="M5 22.5 12 15l5 4 10-11" />
          <path d="M19.5 8H27v7.5" />
        </svg>
      </span>
      <span>market<span className="brand-light">lens</span></span>
    </a>
  )
}

function MarketArtwork() {
  return (
    <div className="market-art" aria-label="Illustration of a rising market chart">
      <div className="art-topline">
        <span className="art-label"><span className="live-dot" /> MARKET PULSE</span>
        <span className="art-period">1D <span>1W</span> 1M 1Y</span>
      </div>
      <div className="art-value">$48,294.18 <span>+2.84%</span></div>
      <div className="art-caption">S&amp;P 500 · Today</div>
      <svg className="chart-illustration" viewBox="0 0 540 190" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#78e0bc" stopOpacity=".22" />
            <stop offset="100%" stopColor="#78e0bc" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="chart-area" d="M0 151 C29 143 37 148 61 131 S91 142 116 118 149 126 169 99 197 116 219 93 250 103 273 71 306 88 324 61 357 78 381 46 411 70 433 39 466 51 482 27 510 40 540 12 V190 H0Z" />
        <path className="chart-line" d="M0 151 C29 143 37 148 61 131 S91 142 116 118 149 126 169 99 197 116 219 93 250 103 273 71 306 88 324 61 357 78 381 46 411 70 433 39 466 51 482 27 510 40 540 12" />
        <circle cx="540" cy="12" r="5" className="chart-point" />
      </svg>
      <div className="chart-axis"><span>09:30</span><span>11:00</span><span>12:30</span><span>14:00</span><span>16:00</span></div>
      <div className="art-footer"><span>NYSE</span><span>● Market open</span></div>
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const response = await fetch(`${apiBaseUrl}/user/checkuser/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) {
        const message = await response.json()
        throw new Error(message.message || `Unable to sign in (${response.status}). Please try again.`)
      }

      window.location.assign('/dashboard')
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to sign in. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-story">
        <Brand />
        <div className="story-content">
          <div className="eyebrow"><span className="eyebrow-line" /> A clearer view of the market</div>
          <h1>Invest with<br />more <span>insight.</span></h1>
          <p className="story-copy">The signals you need. The noise you don’t. Make your next move with confidence.</p>
          <MarketArtwork />
          <div className="story-footnote"><span>01</span> Data-led decisions start here</div>
        </div>
        <div className="story-orbit story-orbit--one" />
        <div className="story-orbit story-orbit--two" />
      </section>

      <section className="auth-panel">
        <div className="mobile-brand"><Brand compact /></div>
        <div className="auth-form-wrap">
          <div className="form-heading">
            <span className="form-kicker">WELCOME BACK</span>
            <h2>Sign in to your account</h2>
            <p>Your market watchlist is right where you left it.</p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <div className="field-label-row">
              <label htmlFor="login-password">Password</label>
            </div>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
          </form>
          <p className="form-switch">New to Marketlens? <a href="/signup">Create an account <span aria-hidden="true">↗</span></a></p>
          <div className="secure-note"><span aria-hidden="true">⌑</span> Your data is encrypted and secure</div>
        </div>
        <footer className="auth-footer"><span>© Marketlens</span><a href="mailto:support@marketlens.app">Need help?</a></footer>
      </section>
    </main>
  )
}

export default Login