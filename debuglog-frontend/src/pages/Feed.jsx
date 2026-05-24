import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  .feed-root {
    min-height: 100vh;
    background: #080b0f;
    font-family: 'JetBrains Mono', monospace;
    color: #e2e8f0;
    position: relative;
  }

  .feed-root::before {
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

  .nav-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .nav-btn {
    padding: 8px 16px;
    border-radius: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }

  .nav-btn-ghost {
    background: transparent;
    border: 1px solid #1a2030;
    color: #4a5568;
  }

  .nav-btn-ghost:hover {
    border-color: #00ffc8;
    color: #00ffc8;
  }

  .nav-btn-primary {
    background: #00ffc8;
    border: none;
    color: #080b0f;
    font-weight: 700;
  }

  .nav-btn-primary:hover {
    background: #00e6b4;
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(0,255,200,0.2);
  }

  .nav-btn-logout {
    background: transparent;
    border: 1px solid #1a2030;
    color: #4a5568;
    padding: 8px 16px;
    border-radius: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .nav-btn-logout:hover {
    border-color: #ff6b6b;
    color: #ff6b6b;
  }

  /* HERO */
  .hero {
    position: relative;
    z-index: 1;
    text-align: center;
    padding: 80px 40px 60px;
    border-bottom: 1px solid rgba(0,255,200,0.06);
  }

  .hero-eyebrow {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #00ffc8;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .hero-eyebrow::before,
  .hero-eyebrow::after {
    content: '';
    width: 30px;
    height: 1px;
    background: #00ffc8;
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.4rem, 5vw, 4rem);
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.04em;
    line-height: 1.05;
    margin-bottom: 16px;
  }

  .hero-title em {
    font-style: normal;
    color: #00ffc8;
  }

  .hero-sub {
    font-size: 13px;
    color: #4a5568;
    max-width: 480px;
    margin: 0 auto 32px;
    line-height: 1.7;
  }

  .hero-stats {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 40px;
    flex-wrap: wrap;
  }

  .hero-stat { text-align: center; }

  .hero-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 1.8rem;
    font-weight: 800;
    color: #fff;
    display: block;
  }

  .hero-stat-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: #4a5568;
  }

  .hero-stat-divider {
    width: 1px;
    height: 32px;
    background: #1a2030;
  }

  /* MAIN LAYOUT */
  .feed-layout {
    position: relative;
    z-index: 1;
    max-width: 1100px;
    margin: 0 auto;
    padding: 48px 40px;
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 32px;
    align-items: start;
  }

  @media (max-width: 900px) {
    .feed-layout { grid-template-columns: 1fr; }
    .feed-sidebar { display: none; }
  }

  /* FEED HEADER */
  .feed-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 24px;
  }

  .feed-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 700;
    color: #fff;
  }

  .feed-count {
    font-size: 11px;
    color: #4a5568;
    margin-top: 2px;
  }

  .filter-tabs {
    display: flex;
    gap: 6px;
  }

  .filter-tab {
    padding: 6px 12px;
    border-radius: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    cursor: pointer;
    transition: all 0.2s;
    border: 1px solid #1a2030;
    background: transparent;
    color: #4a5568;
  }

  .filter-tab.active,
  .filter-tab:hover {
    border-color: #00ffc8;
    color: #00ffc8;
    background: rgba(0,255,200,0.06);
  }

  /* BUG CARD */
  .bug-card {
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 16px;
    transition: all 0.2s;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .bug-card::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: transparent;
    transition: background 0.2s;
  }

  .bug-card:hover {
    border-color: rgba(0,255,200,0.2);
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  }

  .bug-card:hover::before {
    background: #00ffc8;
  }

  .card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 12px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #fff;
    line-height: 1.3;
  }

  .difficulty-badge {
    flex-shrink: 0;
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 10px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .diff-1 { background: rgba(63,185,80,0.12); color: #3fb950; border: 1px solid rgba(63,185,80,0.2); }
  .diff-2 { background: rgba(63,185,80,0.12); color: #3fb950; border: 1px solid rgba(63,185,80,0.2); }
  .diff-3 { background: rgba(210,153,34,0.12); color: #d29922; border: 1px solid rgba(210,153,34,0.2); }
  .diff-4 { background: rgba(248,81,73,0.12); color: #f85149; border: 1px solid rgba(248,81,73,0.2); }
  .diff-5 { background: rgba(248,81,73,0.12); color: #f85149; border: 1px solid rgba(248,81,73,0.2); }

  .card-error {
    font-size: 12px;
    color: #ff6b6b;
    background: rgba(255,107,107,0.06);
    border: 1px solid rgba(255,107,107,0.12);
    border-radius: 6px;
    padding: 8px 12px;
    margin-bottom: 14px;
    font-family: 'JetBrains Mono', monospace;
  }

  .card-error::before {
    content: '> ';
    color: #4a5568;
  }

  .card-solution {
    font-size: 12px;
    color: #4a5568;
    line-height: 1.6;
    margin-bottom: 16px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .card-solution strong {
    color: #00ffc8;
    font-weight: 500;
  }

  .card-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 16px;
  }

  .tag {
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 10px;
    background: #0a0f14;
    border: 1px solid #1a2030;
    color: #4a5568;
    transition: all 0.2s;
  }

  .tag:hover {
    border-color: rgba(0,255,200,0.3);
    color: #00ffc8;
  }

  .card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 14px;
    border-top: 1px solid #1a2030;
  }

  .card-author {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .author-avatar {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: linear-gradient(135deg, #00ffc8, #0066ff);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 700;
    color: #080b0f;
    text-transform: uppercase;
  }

  .author-name {
    font-size: 11px;
    color: #8892a4;
  }

  .card-date {
    font-size: 10px;
    color: #2d3748;
  }

  /* DIFFICULTY LABELS */
  .diff-labels {
    font-size: 10px;
    color: #2d3748;
    margin-left: 4px;
  }

  /* LOADING */
  .loading-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 80px 20px;
    gap: 16px;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .loader {
    width: 32px;
    height: 32px;
    border: 2px solid #1a2030;
    border-top-color: #00ffc8;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .loading-text {
    font-size: 12px;
    color: #4a5568;
  }

  /* EMPTY STATE */
  .empty-state {
    text-align: center;
    padding: 80px 20px;
    color: #4a5568;
  }

  .empty-icon {
    font-size: 2.5rem;
    margin-bottom: 16px;
    display: block;
  }

  .empty-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.2rem;
    font-weight: 700;
    color: #2d3748;
    margin-bottom: 8px;
  }

  .empty-sub { font-size: 12px; line-height: 1.7; }

  /* SIDEBAR */
  .feed-sidebar { position: sticky; top: 88px; }

  .sidebar-card {
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 16px;
  }

  .sidebar-title {
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .sidebar-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #1a2030;
  }

  .diff-legend { display: flex; flex-direction: column; gap: 8px; }

  .diff-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: #4a5568;
  }

  .diff-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 8px;
    display: inline-block;
  }

  .cta-card {
    background: linear-gradient(135deg, rgba(0,255,200,0.06), rgba(0,102,255,0.06));
    border: 1px solid rgba(0,255,200,0.12);
    border-radius: 12px;
    padding: 20px;
    text-align: center;
  }

  .cta-title {
    font-family: 'Syne', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 8px;
  }

  .cta-sub {
    font-size: 11px;
    color: #4a5568;
    line-height: 1.6;
    margin-bottom: 16px;
  }

  .cta-btn {
    display: block;
    width: 100%;
    padding: 10px;
    background: #00ffc8;
    border: none;
    border-radius: 7px;
    color: #080b0f;
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
  }

  .cta-btn:hover {
    background: #00e6b4;
    transform: translateY(-1px);
  }
`;

const difficultyConfig = {
  1: { label: "Silly mistake 🤦", color: "diff-1" },
  2: { label: "Took me a while 😅", color: "diff-2" },
  3: { label: "Lost 2 hours 😤", color: "diff-3" },
  4: { label: "Almost quit 😭", color: "diff-4" },
  5: { label: "Still haunts me 💀", color: "diff-5" },
};

function timeAgo(dateStr) {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function Feed() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    fetch("http://localhost:3000/bugs/public")
      .then((res) => res.json())
      .then((data) => {
        setBugs(data.bugs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = filter === "all"
    ? bugs
    : bugs.filter((b) => b.difficulty >= parseInt(filter));

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <>
      <style>{styles}</style>
      <div className="feed-root">

        {/* NAVBAR */}
        <nav className="navbar">
          <div className="brand">
            <div className="brand-mark">D</div>
            <span className="brand-name">Debug<span>Log</span></span>
          </div>
          <div className="nav-right">
            {isLoggedIn ? (
              <>
                <a href="/new" className="nav-btn nav-btn-primary">+ Log a Bug</a>
                <a href="/dashboard" className="nav-btn">Dashboard</a>
                <button className="nav-btn-logout" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <a href="/login" className="nav-btn nav-btn-ghost">Sign In</a>
                <a href="/signup" className="nav-btn nav-btn-primary">Get Started</a>
              </>
            )}
          </div>
        </nav>

        {/* HERO */}
        <div className="hero">
          <div className="hero-eyebrow">// public debug feed</div>
          <h1 className="hero-title">
            Real bugs.<br />
            <em>Real solutions.</em>
          </h1>
          <p className="hero-sub">
            A community log of debugging stories from real developers.
            Every entry is a lesson someone learned the hard way.
          </p>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-num">{bugs.length}</span>
              <span className="hero-stat-label">Bug logs</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">
                {new Set(bugs.flatMap(b => b.tags || [])).size}
              </span>
              <span className="hero-stat-label">Technologies</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <span className="hero-stat-num">
                {bugs.length > 0
                  ? (bugs.reduce((s, b) => s + (b.difficulty || 0), 0) / bugs.length).toFixed(1)
                  : "—"}
              </span>
              <span className="hero-stat-label">Avg difficulty</span>
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div className="feed-layout">

          {/* FEED */}
          <div>
            <div className="feed-header">
              <div>
                <div className="feed-title">Latest Logs</div>
                <div className="feed-count">{filtered.length} entries</div>
              </div>
              <div className="filter-tabs">
                <button
                  className={`filter-tab ${filter === "all" ? "active" : ""}`}
                  onClick={() => setFilter("all")}
                >All</button>
                <button
                  className={`filter-tab ${filter === "3" ? "active" : ""}`}
                  onClick={() => setFilter("3")}
                >Hard</button>
                <button
                  className={`filter-tab ${filter === "5" ? "active" : ""}`}
                  onClick={() => setFilter("5")}
                >💀</button>
              </div>
            </div>

            {loading && (
              <div className="loading-wrap">
                <div className="loader" />
                <span className="loading-text">Fetching bug logs...</span>
              </div>
            )}

            {!loading && filtered.length === 0 && (
              <div className="empty-state">
                <span className="empty-icon">🐛</span>
                <div className="empty-title">No bugs here</div>
                <p className="empty-sub">
                  Be the first to log a bug.<br />
                  Your debugging story might save someone's night.
                </p>
              </div>
            )}

            {filtered.map((bug) => {
              const diff = difficultyConfig[bug.difficulty] || difficultyConfig[3];
              const initials = bug.userId?.name?.charAt(0)?.toUpperCase() || "A";

              return (
                <div className="bug-card" key={bug._id}>
                  <div className="card-top">
                    <h3 className="card-title">{bug.title}</h3>
                    <span className={`difficulty-badge ${diff.color}`}>
                      {diff.label}
                    </span>
                  </div>

                  {bug.errorMessage && (
                    <div className="card-error">{bug.errorMessage}</div>
                  )}

                  {bug.solution && (
                    <p className="card-solution">
                      <strong>Fix: </strong>{bug.solution}
                    </p>
                  )}

                  {bug.tags?.length > 0 && (
                    <div className="card-tags">
                      {bug.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  )}

                  <div className="card-footer">
                    <div className="card-author">
                      <div className="author-avatar">{initials}</div>
                      <span className="author-name">
                        {bug.userId?.name || "Anonymous"}
                      </span>
                    </div>
                    <span className="card-date">{timeAgo(bug.createdAt)}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* SIDEBAR */}
          <aside className="feed-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-title">Difficulty scale</div>
              <div className="diff-legend">
                {Object.entries(difficultyConfig).map(([k, v]) => (
                  <div key={k} className="diff-item">
                    <span>{v.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cta-card">
              <div className="cta-title">Had a bug lately?</div>
              <p className="cta-sub">
                Log it. Help the next developer who hits the same wall at 2am.
              </p>
              <a href={isLoggedIn ? "/new" : "/signup"} className="cta-btn">
                {isLoggedIn ? "Log a Bug →" : "Join for free →"}
              </a>
            </div>
          </aside>

        </div>
      </div>
    </>
  );
}