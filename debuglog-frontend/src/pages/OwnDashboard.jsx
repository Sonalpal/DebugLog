import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  .dash-root {
    min-height: 100vh;
    background: #080b0f;
    font-family: 'JetBrains Mono', monospace;
    color: #e2e8f0;
    position: relative;
  }

  .dash-root::before {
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

  .nav-right { display: flex; align-items: center; gap: 10px; }

  .nav-btn {
    padding: 8px 16px;
    border-radius: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    text-decoration: none;
    border: 1px solid #1a2030;
    background: transparent;
    color: #4a5568;
  }

  .nav-btn:hover { border-color: #00ffc8; color: #00ffc8; }

  .nav-btn-primary {
    background: #00ffc8;
    border-color: #00ffc8;
    color: #080b0f;
    font-weight: 700;
  }

  .nav-btn-primary:hover {
    background: #00e6b4;
    transform: translateY(-1px);
    box-shadow: 0 4px 16px rgba(0,255,200,0.2);
    color: #080b0f;
  }

  .nav-btn-logout:hover { border-color: #ff6b6b; color: #ff6b6b; }

  /* LAYOUT */
  .dash-layout {
    position: relative;
    z-index: 1;
    max-width: 900px;
    margin: 0 auto;
    padding: 48px 40px 80px;
  }

  /* HEADER */
  .dash-header {
    margin-bottom: 40px;
  }

  .dash-eyebrow {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: #00ffc8;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .dash-eyebrow::before {
    content: '';
    width: 20px;
    height: 1px;
    background: #00ffc8;
  }

  .dash-title {
    font-family: 'Syne', sans-serif;
    font-size: 2.2rem;
    font-weight: 800;
    color: #fff;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 10px;
  }

  .dash-title em { font-style: normal; color: #00ffc8; }

  .dash-sub {
    font-size: 12px;
    color: #4a5568;
  }

  /* STATS ROW */
  .stats-row {
    display: flex;
    gap: 16px;
    margin-bottom: 32px;
    flex-wrap: wrap;
  }

  .stat-pill {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 10px;
  }

  .stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 800;
    color: #fff;
  }

  .stat-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #4a5568;
  }

  /* BUG CARD */
  .bug-card {
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 12px;
    margin-bottom: 14px;
    overflow: hidden;
    transition: border-color 0.2s;
    position: relative;
  }

  .bug-card::before {
    content: '';
    position: absolute;
    left: 0; top: 0; bottom: 0;
    width: 3px;
    background: transparent;
    transition: background 0.2s;
  }

  .bug-card:hover { border-color: rgba(0,255,200,0.15); }
  .bug-card:hover::before { background: #00ffc8; }
  .bug-card.editing { border-color: rgba(0,255,200,0.3); }
  .bug-card.editing::before { background: #00ffc8; }

  .card-body { padding: 20px 24px; }

  .card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 10px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 1rem;
    font-weight: 700;
    color: #fff;
    line-height: 1.3;
  }

  .card-actions { display: flex; gap: 8px; flex-shrink: 0; }

  .btn-edit {
    padding: 6px 14px;
    border-radius: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    background: rgba(88,166,255,0.08);
    border: 1px solid rgba(88,166,255,0.2);
    color: #58a6ff;
  }

  .btn-edit:hover {
    background: #58a6ff;
    color: #080b0f;
  }

  .btn-delete {
    padding: 6px 14px;
    border-radius: 6px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    background: transparent;
    border: 1px solid #1a2030;
    color: #4a5568;
  }

  .btn-delete:hover {
    background: rgba(248,81,73,0.08);
    border-color: rgba(248,81,73,0.3);
    color: #f85149;
  }

  .card-solution {
    font-size: 12px;
    color: #4a5568;
    line-height: 1.6;
    padding-top: 10px;
    border-top: 1px solid #1a2030;
  }

  .card-solution strong { color: #00ffc8; font-weight: 500; }

  .card-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 12px;
  }

  .diff-badge {
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 20px;
    border: 1px solid #1a2030;
    color: #4a5568;
  }

  .card-date { font-size: 10px; color: #2d3748; }

  /* EDIT FORM */
  .edit-form {
    padding: 20px 24px;
    background: #080b0f;
    border-top: 1px solid rgba(0,255,200,0.1);
  }

  .edit-label {
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: #4a5568;
    margin-bottom: 6px;
    display: block;
  }

  .edit-input {
    width: 100%;
    padding: 10px 14px;
    background: #0d1117;
    border: 1px solid #1a2030;
    border-radius: 7px;
    color: #e2e8f0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    outline: none;
    transition: all 0.2s;
    margin-bottom: 12px;
  }

  .edit-input:focus {
    border-color: #00ffc8;
    box-shadow: 0 0 0 3px rgba(0,255,200,0.05);
  }

  textarea.edit-input {
    min-height: 90px;
    resize: none;
    line-height: 1.6;
  }

  .edit-actions { display: flex; gap: 8px; justify-content: flex-end; }

  .btn-save {
    padding: 8px 20px;
    border-radius: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    background: #00ffc8;
    border: none;
    color: #080b0f;
  }

  .btn-save:hover {
    background: #00e6b4;
    transform: translateY(-1px);
  }

  .btn-cancel {
    padding: 8px 20px;
    border-radius: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    background: transparent;
    border: 1px solid #1a2030;
    color: #4a5568;
  }

  .btn-cancel:hover { border-color: #4a5568; color: #8892a4; }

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
    width: 28px; height: 28px;
    border: 2px solid #1a2030;
    border-top-color: #00ffc8;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  .loading-text { font-size: 12px; color: #4a5568; }

  /* EMPTY */
  .empty-state {
    text-align: center;
    padding: 80px 20px;
  }

  .empty-icon { font-size: 2.5rem; margin-bottom: 16px; display: block; }

  .empty-title {
    font-family: 'Syne', sans-serif;
    font-size: 1.2rem;
    font-weight: 700;
    color: #2d3748;
    margin-bottom: 8px;
  }

  .empty-sub { font-size: 12px; color: #2d3748; margin-bottom: 20px; }

  .btn-log {
    display: inline-block;
    padding: 10px 24px;
    background: #00ffc8;
    border-radius: 7px;
    color: #080b0f;
    font-family: 'Syne', sans-serif;
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.2s;
  }

  .btn-log:hover { background: #00e6b4; }

  @media (max-width: 600px) {
    .dash-layout { padding: 24px 16px 60px; }
    .navbar { padding: 0 16px; }
    .card-top { flex-direction: column; gap: 10px; }
  }
`;

const difficultyLabels = {
  1: "Silly mistake 🤦",
  2: "Took a while 😅",
  3: "Lost 2 hours 😤",
  4: "Almost quit 😭",
  5: "Still haunts me 💀",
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

function OwnDashboard() {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSolution, setEditSolution] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/bugs", {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("token")}`
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setBugs(data.bugs || []);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:3000/bugs/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
      });
      setBugs(bugs.filter(bug => bug._id !== id));
    } catch (err) {
      console.log("error occurred");
    }
  };

  const handleEditClick = (bug) => {
    setEditingId(bug._id);
    setEditTitle(bug.title);
    setEditSolution(bug.solution);
  };

  const handleEditSave = async (id) => {
    try {
      await fetch(`http://localhost:3000/bugs/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          title: editTitle,
          solution: editSolution
        })
      });

      setBugs(bugs.map(bug =>
        bug._id === id
          ? { ...bug, title: editTitle, solution: editSolution }
          : bug
      ));

      setEditingId(null);
    } catch (err) {
      console.log("error occurred");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <>
      <style>{styles}</style>
      <div className="dash-root">

        {/* NAVBAR */}
        <nav className="navbar">
          <div className="brand" onClick={() => window.location.href = "/"}>
            <div className="brand-mark">D</div>
            <span className="brand-name">Debug<span>Log</span></span>
          </div>
          <div className="nav-right">
            <a href="/new" className="nav-btn nav-btn-primary">+ Log a Bug</a>
            <a href="/" className="nav-btn">Feed</a>
            <button className="nav-btn nav-btn-logout" onClick={handleLogout}>Logout</button>
          </div>
        </nav>

        {/* CONTENT */}
        <div className="dash-layout">

          <div className="dash-header">
            <div className="dash-eyebrow">// my logs</div>
            <h1 className="dash-title">Your <em>Debug</em> History</h1>
            <p className="dash-sub">Every bug you've conquered. Edit or delete anytime.</p>
          </div>

          {/* STATS */}
          {!loading && bugs.length > 0 && (
            <div className="stats-row">
              <div className="stat-pill">
                <span className="stat-num">{bugs.length}</span>
                <span className="stat-label">Total bugs</span>
              </div>
              <div className="stat-pill">
                <span className="stat-num">
                  {bugs.length > 0
                    ? (bugs.reduce((s, b) => s + (b.difficulty || 0), 0) / bugs.length).toFixed(1)
                    : "—"}
                </span>
                <span className="stat-label">Avg difficulty</span>
              </div>
              <div className="stat-pill">
                <span className="stat-num">
                  {new Set(bugs.flatMap(b => b.tags || [])).size}
                </span>
                <span className="stat-label">Technologies</span>
              </div>
            </div>
          )}

          {/* LOADING */}
          {loading && (
            <div className="loading-wrap">
              <div className="loader" />
              <span className="loading-text">Loading your bugs...</span>
            </div>
          )}

          {/* EMPTY */}
          {!loading && bugs.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">🐛</span>
              <div className="empty-title">No bugs logged yet</div>
              <p className="empty-sub">Start documenting your debugging journey.</p>
              <a href="/new" className="btn-log">Log your first bug →</a>
            </div>
          )}

          {/* BUG LIST */}
          {bugs.map((bug) => (
            <div
              key={bug._id}
              className={`bug-card ${editingId === bug._id ? "editing" : ""}`}
            >
              {editingId === bug._id ? (
                <>
                  <div className="card-body">
                    <div className="card-title" style={{ marginBottom: "16px", color: "#00ffc8" }}>
                      // editing
                    </div>
                  </div>
                  <div className="edit-form">
                    <label className="edit-label">Title</label>
                    <input
                      className="edit-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Bug title"
                    />
                    <label className="edit-label">Solution</label>
                    <textarea
                      className="edit-input"
                      value={editSolution}
                      onChange={(e) => setEditSolution(e.target.value)}
                      placeholder="What fixed it?"
                    />
                    <div className="edit-actions">
                      <button className="btn-cancel" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                      <button className="btn-save" onClick={() => handleEditSave(bug._id)}>
                        Save Changes →
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="card-body">
                  <div className="card-top">
                    <h3 className="card-title">{bug.title}</h3>
                    <div className="card-actions">
                      <button className="btn-edit" onClick={() => handleEditClick(bug)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(bug._id)}>
                        Delete
                      </button>
                    </div>
                  </div>

                  {bug.solution && (
                    <p className="card-solution">
                      <strong>Fix: </strong>{bug.solution}
                    </p>
                  )}

                  <div className="card-meta">
                    {bug.difficulty && (
                      <span className="diff-badge">
                        {difficultyLabels[bug.difficulty]}
                      </span>
                    )}
                    <span className="card-date">{timeAgo(bug.createdAt)}</span>
                  </div>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </>
  );
}

export default OwnDashboard;