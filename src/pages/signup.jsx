import { useState } from 'react'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL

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

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [isCodeSent, setIsCodeSent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    const endpoint = isCodeSent ? '/user/checkotp/' : '/user/adduser/'
    const body = isCodeSent ? { email, sotp: code } : { name, email, password }

    try {
      const response = await fetch(`${apiBaseUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (!response.ok) {
        const message = await response.json()
        throw new Error(message.message || `Unable to ${isCodeSent ? 'verify your email' : 'create your account'} (${response.status}).`)
      }

      if (isCodeSent) {
        window.location.assign('/dashboard')
      } else {
        setIsCodeSent(true)
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Something went wrong. Please try again.')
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
          <h1>Your next move<br />starts <span>here.</span></h1>
          <p className="story-copy">Build a sharper market routine with the insights and tools that move with you.</p>
          <div className="signup-highlights">
            <div><span className="highlight-icon">↗</span><span><strong>See the bigger picture</strong><small>Market signals, without the noise.</small></span></div>
            <div><span className="highlight-icon">⌁</span><span><strong>Keep your edge</strong><small>Your watchlist, all in one place.</small></span></div>
            <div><span className="highlight-icon">◎</span><span><strong>Make informed moves</strong><small>Analysis that works for you.</small></span></div>
          </div>
          <div className="story-footnote"><span>01</span> A smarter way to follow the market</div>
        </div>
        <div className="story-orbit story-orbit--one" />
        <div className="story-orbit story-orbit--two" />
      </section>

      <section className="auth-panel">
        <div className="mobile-brand"><Brand compact /></div>
        <div className="auth-form-wrap">
          <div className="form-heading">
            <span className="form-kicker">{isCodeSent ? 'CHECK YOUR INBOX' : 'GET STARTED'}</span>
            <h2>{isCodeSent ? 'Verify your email' : 'Create your account'}</h2>
            <p>
              {isCodeSent
                ? <>We sent a verification code to <strong className="email-highlight">{email}</strong>.</>
                : 'Join Marketlens and make every market move count.'}
            </p>
          </div>
          <form className="auth-form" onSubmit={handleSubmit}>
            {!isCodeSent ? (
              <>
                <label htmlFor="signup-name">Full name</label>
                <input
                  id="signup-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
                <label htmlFor="signup-email">Email address</label>
                <input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <label htmlFor="signup-password">Password</label>
                <input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                />
              </>
            ) : (
              <label htmlFor="signup-code">Email OTP</label>
            )}
            {isCodeSent && (
              <input
                id="signup-code"
                className="verification-input"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="Enter the OTP from your email"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                required
              />
            )}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="submit-button" type="submit" disabled={isSubmitting}>
              {isSubmitting
                ? (isCodeSent ? 'Checking OTP…' : 'Sending OTP…')
                : (isCodeSent ? 'Verify email' : 'Create account')}
              {!isSubmitting && <span aria-hidden="true">→</span>}
            </button>
            {isCodeSent && (
              <button className="text-button" type="button" onClick={() => { setIsCodeSent(false); setCode(''); setError('') }}>
                Use a different email address
              </button>
            )}
          </form>
          <p className="form-switch">Already have an account? <a href="/login">Sign in <span aria-hidden="true">↗</span></a></p>
          <div className="secure-note"><span aria-hidden="true">⌑</span> Your data is encrypted and secure</div>
        </div>
        <footer className="auth-footer"><span>© Marketlens</span><a href="mailto:support@marketlens.app">Need help?</a></footer>
      </section>
    </main>
  )
}

export default Signup