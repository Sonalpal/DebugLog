import { useState } from "react";
 
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
 
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
 
  .new-root {
    min-height: 100vh;
    background: #080b0f;
    font-family: 'JetBrains Mono', monospace;
    color: #e2e8f0;
    position: relative;
  }
 
  .new-root::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(0,255,200,0.025) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,255,200,0.025) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
    z-index: 0;
  }
 
  /* NAVBAR */
  .navbar {
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 64px;
    background: rgba(8,11,15,0.9);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(0,255,200,0.08);
  }
 
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    cursor: pointer;
  }
 
  .brand-mark {
    width: 32px;
    height: 32px;
    border: 2px solid #00ffc8;
    border-radius: 7px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 14px;
    color: #00ffc8;
    box-shadow: 0 0 16px rgba(0,255,200,0.15);
  }
 
  .brand-name {
    font-family: 'Syne', sans-serif;
    font-size: 1.2rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.02em;
  }
 
  .brand-name span { color: #00ffc8; }
 
  .nav-back {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    background: transparent;
    border: 1px solid #1a2030;
    color: #4a5568;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }
 
  .nav-back:hover {
    border-color: #00ffc8;
    color: #00ffc8;
  }
 
  /* PAGE LAYOUT */
  .new-layout {
    position: relative;
    z-index: 1;
    max-width: 800px;
    margin: 0 auto;
    padding: 48px 40px 80px;
  }
 
  /* PAGE HEADER */
  .page-header {
    margin-bottom: 40px;
  }
 
  .page-eyebrow {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #00ffc8;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
 
  .page-eyebrow::before {
    content: '';
    width: 20px;
    height: 1px;
    background: #00ffc8;
  }
 
  .page-title {
    font-family: 'Syne', sans-serif;
    font-size: 2.2rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 10px;
  }
 
  .page-title em {
    font-style: normal;
    color: #00ffc8;
  }
 
  .page-sub {
    font-size: 12px;
    color: #4a5568;
    line-height: 1.7;
  }
 
  /* FORM */
  .bug-form {
    display: flex;
    flex-direction: column;
    gap: 0;
  }
 
  /* SECTION */
  .form-section {
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 16px;
    transition: border-color 0.2s;
  }
 
  .form-section:focus-within {
    border-color: rgba(0,255,200,0.2);
  }
 
  .section-label {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #4a5568;
    margin-bottom: 10px;
    font-weight: 600;
  }
 
  .section-num {
    width: 20px;
    height: 20px;
    border: 1px solid rgba(0,255,200,0.2);
    border-radius: 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    color: #00ffc8;
    flex-shrink: 0;
  }
 
  .section-hint {
    font-size: 11px;
    color: #2d3748;
    margin-bottom: 10px;
    font-style: italic;
  }
 
  /* INPUTS */
  .field-input {
    width: 100%;
    padding: 12px 14px;
    background: #080b0f;
    border: 1px solid #1a2030;
    border-radius: 8px;
    color: #e2e8f0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: all 0.2s;
    resize: none;
  }
 
  .field-input::placeholder { color: #2d3748; }
 
  .field-input:focus {
    border-color: #00ffc8;
    background: #0a0f14;
    box-shadow: 0 0 0 3px rgba(0,255,200,0.05);
  }
 
  textarea.field-input {
    min-height: 100px;
    line-height: 1.6;
  }
 
  textarea.field-input.tall {
    min-height: 130px;
  }
 
  /* DIFFICULTY SELECTOR */
  .difficulty-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
  }
 
  .diff-option {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 12px 8px;
    background: #080b0f;
    border: 1px solid #1a2030;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'JetBrains Mono', monospace;
  }
 
  .diff-option:hover {
    border-color: rgba(0,255,200,0.3);
  }
 
  .diff-option.selected {
    border-color: #00ffc8;
    background: rgba(0,255,200,0.05);
  }
 
  .diff-emoji { font-size: 1.2rem; }
 
  .diff-num {
    font-size: 11px;
    font-weight: 600;
    color: #4a5568;
  }
 
  .diff-option.selected .diff-num { color: #00ffc8; }
 
  .diff-desc {
    font-size: 9px;
    color: #2d3748;
    text-align: center;
    line-height: 1.4;
  }
 
  .diff-option.selected .diff-desc { color: #4a5568; }
 
  /* TAGS INPUT */
  .tags-hint {
    font-size: 10px;
    color: #2d3748;
    margin-top: 8px;
  }
 
  .tags-preview {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 10px;
    min-height: 24px;
  }
 
  .tag-chip {
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 10px;
    background: rgba(0,255,200,0.06);
    border: 1px solid rgba(0,255,200,0.15);
    color: #00ffc8;
  }
 
  /* ERROR */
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
 
  /* SUBMIT */
  .submit-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 8px;
  }
 
  .submit-hint {
    font-size: 11px;
    color: #2d3748;
    line-height: 1.6;
  }
 
  .btn-submit {
    flex-shrink: 0;
    padding: 14px 32px;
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
  }
 
  .btn-submit:hover {
    background: #00e6b4;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(0,255,200,0.25);
  }
 
  .btn-submit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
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
 
  @media (max-width: 600px) {
    .new-layout { padding: 24px 16px 60px; }
    .difficulty-grid { grid-template-columns: repeat(3, 1fr); }
    .submit-row { flex-direction: column; }
    .btn-submit { width: 100%; }
  }
`;
 
const difficultyOptions = [
  { value: 1, emoji: "🤦", label: "1", desc: "Silly mistake" },
  { value: 2, emoji: "😅", label: "2", desc: "Took a while" },
  { value: 3, emoji: "😤", label: "3", desc: "Lost 2 hours" },
  { value: 4, emoji: "😭", label: "4", desc: "Almost quit" },
  { value: 5, emoji: "💀", label: "5", desc: "Still haunts me" },
];
 
function New() {
  const [title, setTitle] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [description, setDescription] = useState("");
  const [whatFailed, setFailed] = useState("");
  const [solution, setSolution] = useState("");
  const [tags, setTags] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
 
  const tagPreview = tags
    ? tags.split(",").map(t => t.trim()).filter(t => t.length > 0)
    : [];
 
  const onHandleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
 
    try {
      const res = await fetch("http://localhost:3000/bugs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          title,
          errorMessage: errorMsg,
          description,
          whatFailed,
          solution,
          tags: tags.split(",").map(t => t.trim()),
          difficulty: parseInt(difficulty)
        })
      });
 
      const data = await res.json();
 
      if (!res.ok) {
        setError(data.message || "Failed to post bug");
        return;
      }
 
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
      <div className="new-root">
 
        {/* NAVBAR */}
        <nav className="navbar">
          <div className="brand" onClick={() => window.location.href = "/"}>
            <div className="brand-mark">D</div>
            <span className="brand-name">Debug<span>Log</span></span>
          </div>
          <a href="/" className="nav-back">← Back to feed</a>
        </nav>
 
        {/* CONTENT */}
        <div className="new-layout">
 
          <div className="page-header">
            <div className="page-eyebrow">// new entry</div>
            <h1 className="page-title">
              Log a <em>bug</em>
            </h1>
            <p className="page-sub">
              Document what broke, what you tried, and what fixed it.
              Your debugging story might save someone else's night.
            </p>
          </div>
 
          {error && (
            <div className="error-box">
              <span>⚠</span>
              <span>{error}</span>
            </div>
          )}
 
          <form className="bug-form" onSubmit={onHandleSubmit}>
 
            {/* TITLE */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">01</span>
                Title
              </div>
              <p className="section-hint">Give your bug a short descriptive name</p>
              <input
                className="field-input"
                type="text"
                placeholder="e.g. useState not updating immediately"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
 
            {/* ERROR MESSAGE */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">02</span>
                Error Message
              </div>
              <p className="section-hint">Paste the exact error from your console</p>
              <textarea
                className="field-input"
                placeholder="Cannot read properties of undefined reading 'map'"
                required
                value={errorMsg}
                onChange={(e) => setErrorMsg(e.target.value)}
              />
            </div>
 
            {/* DESCRIPTION */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">03</span>
                Description
              </div>
              <p className="section-hint">What were you trying to build when this happened?</p>
              <textarea
                className="field-input tall"
                placeholder="I was building a product listing page and trying to map over the data..."
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
 
            {/* WHAT FAILED */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">04</span>
                What Failed
              </div>
              <p className="section-hint">What did you try that didn't work?</p>
              <textarea
                className="field-input tall"
                placeholder="Tried checking if data existed, tried optional chaining, tried adding a loading state..."
                required
                value={whatFailed}
                onChange={(e) => setFailed(e.target.value)}
              />
            </div>
 
            {/* SOLUTION */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">05</span>
                Solution
              </div>
              <p className="section-hint">What finally fixed it?</p>
              <textarea
                className="field-input tall"
                placeholder="The API was returning null on first render. Added optional chaining and a fallback empty array..."
                required
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
              />
            </div>
 
            {/* TAGS */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">06</span>
                Tags
              </div>
              <p className="section-hint">What technologies were involved?</p>
              <input
                className="field-input"
                type="text"
                placeholder="React, Node.js, MongoDB, JWT"
                required
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
              <p className="tags-hint">Separate tags with commas</p>
              {tagPreview.length > 0 && (
                <div className="tags-preview">
                  {tagPreview.map((tag, i) => (
                    <span key={i} className="tag-chip">{tag}</span>
                  ))}
                </div>
              )}
            </div>
 
            {/* DIFFICULTY */}
            <div className="form-section">
              <div className="section-label">
                <span className="section-num">07</span>
                Difficulty
              </div>
              <p className="section-hint">How painful was this bug?</p>
              <div className="difficulty-grid">
                {difficultyOptions.map((opt) => (
                  <div
                    key={opt.value}
                    className={`diff-option ${difficulty === String(opt.value) ? "selected" : ""}`}
                    onClick={() => setDifficulty(String(opt.value))}
                  >
                    <span className="diff-emoji">{opt.emoji}</span>
                    <span className="diff-num">{opt.label}</span>
                    <span className="diff-desc">{opt.desc}</span>
                  </div>
                ))}
              </div>
            </div>
 
            {/* SUBMIT */}
            <div className="submit-row">
              <p className="submit-hint">
                Your bug will be posted publicly<br />
                and visible to all developers.
              </p>
              <button
                className="btn-submit"
                type="submit"
                disabled={loading || !difficulty}
              >
                {loading ? (
                  <><span className="spinner" />Posting...</>
                ) : (
                  "Post Bug Log →"
                )}
              </button>
            </div>
 
          </form>
        </div>
      </div>
    </>
  );
}
 
export default New;
 