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

  /* steps list */
  .steps {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-top: 8px;
  }

  .step {
    display: flex;
    align-items: flex-start;
    gap: 14px;
  }

  .step-num {
    width: 24px;
    height: 24px;
    border: 1px solid rgba(0,255,200,0.3);
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    color: #00ffc8;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .step-text {
    font-size: 12px;
    color: #4a5568;
    line-height: 1.6;
  }

  .step-text strong {
    color: #8892a4;
    font-weight: 500;
  }

  /* right panel */
  .auth-right {
    width: 500px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 48px;
    position: relative;
    z-index: 1;
    overflow-y: auto;
  }

  @media (max-width: 768px) {
    .auth-right { width: 100%; padding: 32px 24px; }
  }

  .form-header { margin-bottom: 36px; }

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

  .field { margin-bottom: 18px; }

  .field-label {
    display: block;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #4a5568;
    margin-bottom: 8px;
  }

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

  /* password strength */
  .password-strength {
    display: flex;
    gap: 4px;
    margin-top: 8px;
  }

  .strength-bar {
    flex: 1;
    height: 2px;
    background: #1a2030;
    border-radius: 2px;
    transition: background 0.3s;
  }

  .strength-bar.weak { background: #ff6b6b; }
  .strength-bar.medium { background: #ffd93d; }
  .strength-bar.strong { background: #00ffc8; }

  .strength-label {
    font-size: 10px;
    color: #4a5568;
    margin-top: 4px;
    text-align: right;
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

  /* terms */
  .terms {
    font-size: 11px;
    color: #2d3748;
    margin-top: 12px;
    line-height: 1.6;
    text-align: center;
  }

  /* submit */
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

  .btn-submit:hover {
    background: #00e6b4;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0,255,200,0.25);
  }

  .btn-submit:active { transform: translateY(0); }

  .btn-submit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  .form-footer {
    margin-top: 24px;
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

  .divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 20px 0;
  }

  .divider-line { flex: 1; height: 1px; background: #1a2030; }

  .divider-text {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #2d3748;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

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
`;

function getStrength(password) {
  if (password.length === 0) return 0;
  if (password.length < 6) return 1;
  if (password.length < 10) return 2;
  return 3;
}

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const strength = getStrength(password);
  const strengthLabels = ["", "Weak", "Good", "Strong"];
  const strengthColors = ["", "weak", "medium", "strong"];

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed. Please try again.");
        return;
      }

      window.location.href = "/login";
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
            <div className="hero-label">Start in 60 seconds</div>
            <h1 className="hero-title">
              Document bugs.<br />
              <em>Build reputation.</em>
              <span className="cursor" />
            </h1>
            <p className="hero-desc">
              Every bug you've fixed is a story worth telling.
              DebugLog helps you share it.
            </p>

            <div className="steps" style={{ marginTop: "32px" }}>
              <div className="step">
                <div className="step-num">01</div>
                <div className="step-text">
                  <strong>Create your account</strong><br />
                  Free forever. No credit card needed.
                </div>
              </div>
              <div className="step">
                <div className="step-num">02</div>
                <div className="step-text">
                  <strong>Log your first bug</strong><br />
                  What broke? What failed? What fixed it?
                </div>
              </div>
              <div className="step">
                <div className="step-num">03</div>
                <div className="step-text">
                  <strong>Share your public profile</strong><br />
                  Put the link on your resume and LinkedIn.
                </div>
              </div>
            </div>
          </div>

          <div style={{ fontSize: "11px", color: "#2d3748" }}>
            Built with Node.js · Express · MongoDB · React
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-right">
          <div className="form-header">
            <div className="form-eyebrow">// new account</div>
            <h2 className="form-title">Create your<br />free account</h2>
            <p className="form-subtitle">Join developers logging real bugs</p>
          </div>

          {error && (
            <div className="error-box">
              <span>⚠</span>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSignup}>
            <div className="field">
              <label className="field-label">Full name</label>
              <input
                className="field-input"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label className="field-label">Email address</label>
              <input
                className="field-input"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label className="field-label">Password</label>
              <input
                className="field-input"
                type="password"
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {password.length > 0 && (
                <>
                  <div className="password-strength">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`strength-bar ${i <= strength ? strengthColors[strength] : ""}`}
                      />
                    ))}
                  </div>
                  <div className="strength-label">{strengthLabels[strength]}</div>
                </>
              )}
            </div>

            <button className="btn-submit" type="submit" disabled={loading}>
              {loading ? (
                <><span className="spinner" />Creating account...</>
              ) : (
                "Create Account →"
              )}
            </button>

            <p className="terms">
              By signing up you agree that this is a portfolio project
              and your data is used for demo purposes only.
            </p>
          </form>

          <div className="divider">
            <div className="divider-line" />
            <span className="divider-text">or</span>
            <div className="divider-line" />
          </div>

          <div className="form-footer">
            Already have an account?{" "}
            <a href="/login">Sign in</a>
          </div>
        </div>

      </div>
    </>
  );
}