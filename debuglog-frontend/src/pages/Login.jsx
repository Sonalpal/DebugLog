import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  .auth-root {
    min-height: 100vh;
    background: #080b0f;
    display: flex;
    font-family: 'JetBrains Mono', monospace;
    overflow: hidden;
    position: relative;
  }

  /* animated grid background */
  .auth-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,255,200,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,200,0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: 0;
  }

  /* left decorative panel */
  .auth-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 48px;
    position: relative;
    z-index: 1;
    border-right: 1px solid rgba(0,255,200,0.08);
  }

  @media (max-width: 768px) { .auth-left { display: none; } }

  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .brand-mark {
    width: 36px;
    height: 36px;
    border: 2px solid #00ffc8;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    color: #00ffc8;
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    box-shadow: 0 0 20px rgba(0,255,200,0.2);
  }

  .brand-name {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.02em;
  }

  .brand-name span { color: #00ffc8; }

  .left-hero {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 40px 0;
  }

  .hero-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #00ffc8;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .hero-label::before {
    content: '';
    width: 20px;
    height: 1px;
    background: #00ffc8;
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2rem, 3vw, 3rem);
    font-weight: 800;
    color: #fff;
    line-height: 1.1;
    letter-spacing: -0.03em;
    margin-bottom: 20px;
  }

  .hero-title em {
    font-style: normal;
    color: #00ffc8;
  }

  .hero-desc {
    font-size: 13px;
    color: #4a5568;
    line-height: 1.7;
    max-width: 340px;
  }

  .left-stats {
    display: flex;
    gap: 32px;
  }

  .stat { display: flex; flex-direction: column; gap: 4px; }

  .stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 1.6rem;
    font-weight: 800;
    color: #fff;
  }

  .stat-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #4a5568;
  }

  /* right form panel */
  .auth-right {
    width: 480px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 48px;
    position: relative;
    z-index: 1;
  }

  @media (max-width: 768px) {
    .auth-right { width: 100%; padding: 32px 24px; }
  }

  .form-header { margin-bottom: 40px; }

  .form-eyebrow {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #00ffc8;
    margin-bottom: 10px;
  }

  .form-title {
    font-family: 'Syne', sans-serif;
    font-size: 2rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .form-subtitle {
    font-size: 12px;
    color: #4a5568;
    margin-top: 8px;
  }

  /* form fields */
  .field { margin-bottom: 20px; }

  .field-label {
    display: block;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #4a5568;
    margin-bottom: 8px;
  }

  .field-wrap { position: relative; }

  .field-input {
    width: 100%;
    padding: 14px 16px;
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 8px;
    color: #e2e8f0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: all 0.2s;
  }

  .field-input::placeholder { color: #2d3748; }

  .field-input:focus {
    border-color: #00ffc8;
    background: #0a0f14;
    box-shadow: 0 0 0 3px rgba(0,255,200,0.06), 0 0 20px rgba(0,255,200,0.04);
  }

  /* error */
  .error-box {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 14px;
    background: rgba(255,59,48,0.08);
    border: 1px solid rgba(255,59,48,0.2);
    border-radius: 8px;
    margin-bottom: 20px;
    font-size: 12px;
    color: #ff6b6b;
  }

  /* submit button */
  .btn-submit {
    width: 100%;
    padding: 14px;
    background: #00ffc8;
    border: none;
    border-radius: 8px;
    color: #080b0f;
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 0.05em;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
    margin-top: 8px;
  }

  .btn-submit::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
    opacity: 0;
    transition: opacity 0.2s;
  }

  .btn-submit:hover {
    background: #00e6b4;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0,255,200,0.25);
  }

  .btn-submit:hover::after { opacity: 1; }
  .btn-submit:active { transform: translateY(0); }

  .btn-submit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  /* footer link */
  .form-footer {
    margin-top: 28px;
    text-align: center;
    font-size: 12px;
    color: #4a5568;
  }

  .form-footer a {
    color: #00ffc8;
    text-decoration: none;
    font-weight: 500;
  }

  .form-footer a:hover { text-decoration: underline; }

  /* terminal cursor blink */
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }

  .cursor {
    display: inline-block;
    width: 2px;
    height: 1em;
    background: #00ffc8;
    margin-left: 4px;
    vertical-align: middle;
    animation: blink 1s step-end infinite;
  }

  /* divider */
  .divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 24px 0;
  }

  .divider-line {
    flex: 1;
    height: 1px;
    background: #1a2030;
  }

  .divider-text {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #2d3748;
  }

  /* loading spinner */
  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .spinner {
    width: 14px;
    height: 14px;
    border: 2px solid rgba(8,11,15,0.3);
    border-top-color: #080b0f;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
    display: inline-block;
    margin-right: 8px;
    vertical-align: middle;
  }
`;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed. Check your credentials.");
        return;
      }

      localStorage.setItem("token", data.token);
      window.location.href = "/";
    } catch (err) {
      setError("Cannot connect to server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div className="auth-root">

        {/* Left panel */}
        <div className="auth-left">
          <div className="brand">
            <div className="brand-mark">D</div>
            <span className="brand-name">Debug<span>Log</span></span>
          </div>

          <div className="left-hero">
            <div className="hero-label">For developers, by developers</div>
            <h1 className="hero-title">
              Turn your bugs into<br />
              <em>shared knowledge</em>
              <span className="cursor" />
            </h1>
            <p className="hero-desc">
              Log your debugging stories. Help others skip the 3am frustration.
              Build a public portfolio of problems you've actually solved.
            </p>
          </div>

          <div className="left-stats">
            <div className="stat">
              <span className="stat-num">100%</span>
              <span className="stat-label">Real bugs</span>
            </div>
            <div className="stat">
              <span className="stat-num">∞</span>
              <span className="stat-label">Devs helped</span>
            </div>
            <div className="stat">
              <span className="stat-num">0</span>
              <span className="stat-label">Tutorial code</span>
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-right">
          <div className="form-header">
            <div className="form-eyebrow">// welcome back</div>
            <h2 className="form-title">Sign in to<br />your account</h2>
            <p className="form-subtitle">Access your debug logs and public profile</p>
          </div>

          {error && (
            <div className="error-box">
              <span>⚠</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="field">
              <label className="field-label">Email address</label>
              <div className="field-wrap">
                <input
                  className="field-input"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label className="field-label">Password</label>
              <div className="field-wrap">
                <input
                  className="field-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button className="btn-submit" type="submit" disabled={loading}>
              {loading ? (
                <><span className="spinner" />Authenticating...</>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">or</span>
            <div className="divider-line" />
          </div>

          <div className="form-footer">
            Don't have an account?{" "}
            <a href="/signup">Create one free</a>
          </div>
        </div>

      </div>
    </>
  );
}