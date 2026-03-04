import { useState, useEffect, useRef } from "react";

// ── GLOBAL STYLES ──────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy: #0a1628;
      --deep: #111d35;
      --card: #152040;
      --border: #1e3058;
      --teal: #00c9a7;
      --teal-dim: rgba(0,201,167,0.12);
      --gold: #f5c842;
      --muted: #8096b8;
      --text: #dce8ff;
      --white: #f0f6ff;
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--navy);
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      min-height: 100vh;
      overflow-x: hidden;
    }

    h1,h2,h3 { font-family: 'DM Serif Display', serif; }

    /* scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--deep); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

    /* animations */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse-ring {
      0%   { transform: scale(1);   opacity: .6; }
      100% { transform: scale(1.6); opacity: 0; }
    }
    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
    @keyframes spin   { to { transform: rotate(360deg); } }
    @keyframes shimmer {
      0%   { background-position: -400px 0; }
      100% { background-position: 400px 0; }
    }

    .fade-up { animation: fadeUp .5s ease both; }

    .btn-primary {
      background: var(--teal);
      color: var(--navy);
      border: none;
      padding: 12px 28px;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 600;
      font-size: 15px;
      cursor: pointer;
      transition: all .2s;
      letter-spacing: .3px;
    }
    .btn-primary:hover { background: #00e8c0; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,201,167,.35); }
    .btn-primary:disabled { opacity: .4; cursor: not-allowed; transform: none; box-shadow: none; }

    .btn-outline {
      background: transparent;
      color: var(--teal);
      border: 1.5px solid var(--teal);
      padding: 10px 24px;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-weight: 500;
      font-size: 14px;
      cursor: pointer;
      transition: all .2s;
    }
    .btn-outline:hover { background: var(--teal-dim); }

    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 28px;
    }

    input, select, textarea {
      background: var(--deep);
      border: 1.5px solid var(--border);
      color: var(--text);
      border-radius: 10px;
      padding: 11px 16px;
      font-family: 'DM Sans', sans-serif;
      font-size: 14px;
      width: 100%;
      outline: none;
      transition: border-color .2s;
    }
    input:focus, select:focus, textarea:focus { border-color: var(--teal); }
    input::placeholder, textarea::placeholder { color: var(--muted); }
    select option { background: var(--deep); }

    label { font-size: 13px; color: var(--muted); font-weight: 500; display: block; margin-bottom: 6px; }

    .tag {
      display: inline-flex; align-items: center; gap: 4px;
      background: var(--teal-dim); color: var(--teal);
      border: 1px solid rgba(0,201,167,.25);
      border-radius: 6px; padding: 3px 10px; font-size: 12px; font-weight: 500;
    }
  `}</style>
);

// ── NAV ────────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "test",        label: "Eye Test",      icon: "👁" },
  { id: "prescriptions", label: "Prescriptions", icon: "📋" },
  { id: "clinics",    label: "Find Clinics",   icon: "🏥" },
];

function Nav({ page, setPage }) {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(10,22,40,.88)", backdropFilter: "blur(14px)",
      borderBottom: "1px solid var(--border)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 32px", height: 64,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 26 }}>🔬</span>
        <span style={{ fontFamily: "DM Serif Display", fontSize: 20, color: "var(--white)" }}>
          VisionCheck
        </span>
        <span className="tag" style={{ marginLeft: 4 }}>Beta</span>
      </div>
      <div style={{ display: "flex", gap: 6 }}>
        {NAV_ITEMS.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)} style={{
            background: page === n.id ? "var(--teal-dim)" : "transparent",
            border: page === n.id ? "1px solid rgba(0,201,167,.3)" : "1px solid transparent",
            color: page === n.id ? "var(--teal)" : "var(--muted)",
            borderRadius: 10, padding: "8px 18px",
            cursor: "pointer", fontFamily: "DM Sans", fontWeight: 500, fontSize: 14,
            transition: "all .2s", display: "flex", alignItems: "center", gap: 6,
          }}>
            <span>{n.icon}</span>{n.label}
          </button>
        ))}
      </div>
    </nav>
  );
}

// ── EYE TEST PAGE ──────────────────────────────────────────────────────────────
const SNELLEN_ROWS = [
  { size: 96, letters: ["E"],                     label: "20/200" },
  { size: 72, letters: ["F","P"],                 label: "20/100" },
  { size: 56, letters: ["T","O","Z"],             label: "20/70"  },
  { size: 40, letters: ["L","P","E","D"],         label: "20/50"  },
  { size: 28, letters: ["P","E","C","F","D"],     label: "20/40"  },
  { size: 20, letters: ["E","D","F","C","Z","P"], label: "20/30"  },
  { size: 16, letters: ["F","E","L","O","P","Z","D"], label: "20/20" },
];

const QUESTIONNAIRE = [
  { q: "Do you experience blurry vision when looking at distant objects?",  key: "blurryFar" },
  { q: "Do you experience blurry vision when reading or doing close work?", key: "blurryNear" },
  { q: "Do you experience eye strain or headaches after screen time?",      key: "eyeStrain" },
  { q: "Do you squint to see clearly?",                                     key: "squinting" },
  { q: "Do you see halos around lights at night?",                          key: "halos" },
  { q: "When did you last have a professional eye exam?",                   key: "lastExam", type: "select",
    options: ["Less than 1 year ago", "1–2 years ago", "2–5 years ago", "More than 5 years ago", "Never"] },
  { q: "Do you have a family history of eye conditions?",                   key: "familyHistory", type: "select",
    options: ["No", "Glaucoma", "Macular degeneration", "Cataracts", "Myopia / Hyperopia", "Other"] },
];

function EyeTestPage({ onSaveResult }) {
  const [phase, setPhase] = useState("intro"); // intro | chart | questionnaire | result
  const [distance, setDistance] = useState(60);
  const [covered, setCovered] = useState("left"); // which eye is covered
  const [results, setResults] = useState({ right: null, left: null });
  const [currentEye, setCurrentEye] = useState("right");
  const [lastRow, setLastRow] = useState(null);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function startTest() { setPhase("chart"); setCurrentEye("right"); setLastRow(null); }

  function markRow(label) { setLastRow(label); }

  function finishEye() {
    const val = lastRow || "20/200";
    setResults(r => ({ ...r, [currentEye]: val }));
    if (currentEye === "right") {
      setCurrentEye("left");
      setCovered("right");
      setLastRow(null);
    } else {
      setPhase("questionnaire");
    }
  }

  function computeScore() {
    let s = 100;
    if (answers.blurryFar === "yes") s -= 15;
    if (answers.blurryNear === "yes") s -= 15;
    if (answers.eyeStrain === "yes") s -= 10;
    if (answers.squinting === "yes") s -= 10;
    if (answers.halos === "yes") s -= 10;
    const examPenalty = { "Less than 1 year ago":0,"1–2 years ago":0,"2–5 years ago":5,"More than 5 years ago":15,"Never":20 };
    s -= (examPenalty[answers.lastExam] || 0);
    const final = { right: results.right || "20/200", left: results.left || "20/200", score: Math.max(s,0), answers };
    setScore(final);
    onSaveResult(final);
    setPhase("result");
  }

  const acuityNote = (label) => {
    if (!label) return "";
    if (label === "20/20") return "Perfect vision — no correction needed";
    if (label === "20/30" || label === "20/40") return "Mild reduction — may need glasses";
    if (label === "20/50" || label === "20/70") return "Moderate reduction — glasses recommended";
    return "Significant reduction — consult an ophthalmologist";
  };

  if (phase === "intro") return (
    <div className="fade-up" style={{ maxWidth: 700, margin: "60px auto", padding: "0 20px" }}>
      <h2 style={{ fontFamily: "DM Serif Display", fontSize: 38, color: "var(--white)", marginBottom: 12 }}>
        Eye Power Check
      </h2>
      <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: 32 }}>
        This self-assessment combines a Snellen visual acuity chart with a symptom questionnaire
        to help you understand your vision. <strong style={{ color: "var(--gold)" }}>This is not a replacement for a professional eye exam.</strong>
      </p>

      <div className="card" style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 17, color: "var(--white)", marginBottom: 16 }}>Before you begin</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            ["📏","Sit or stand","Ensure you are the correct distance from your screen."],
            ["💡","Good lighting","Make sure the room is well lit."],
            ["🕶","Glasses/contacts","If you normally wear them, have them ready for comparison."],
            ["🤲","Cover one eye","You will test each eye separately."],
          ].map(([ico,title,desc]) => (
            <div key={title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
              <span style={{ fontSize: 22 }}>{ico}</span>
              <div>
                <div style={{ fontWeight: 600, color: "var(--white)", fontSize: 14 }}>{title}</div>
                <div style={{ color: "var(--muted)", fontSize: 13 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 32 }}>
        <label>Your distance from screen</label>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
          <input type="range" min={40} max={100} value={distance}
            onChange={e => setDistance(+e.target.value)}
            style={{ flex: 1, accentColor: "var(--teal)", background:"transparent", border:"none", padding:0 }} />
          <span style={{ color: "var(--teal)", fontWeight: 600, minWidth: 60 }}>{distance} cm</span>
        </div>
        <p style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>Standard is 60 cm (about 2 feet)</p>
      </div>

      <button className="btn-primary" onClick={startTest} style={{ width: "100%", padding: 16, fontSize: 16 }}>
        Start Eye Test →
      </button>
    </div>
  );

  if (phase === "chart") return (
    <div className="fade-up" style={{ maxWidth: 760, margin: "40px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: "DM Serif Display", fontSize: 28, color: "var(--white)" }}>
            Snellen Chart — {currentEye === "right" ? "Right Eye" : "Left Eye"}
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 13, marginTop: 4 }}>
            Cover your <strong style={{ color: "var(--teal)" }}>{covered}</strong> eye. Read each row aloud.
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>Last readable row</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "var(--teal)" }}>{lastRow || "—"}</div>
        </div>
      </div>

      <div className="card" style={{ textAlign: "center", padding: "36px 20px", marginBottom: 20 }}>
        {SNELLEN_ROWS.map((row, i) => (
          <div key={i} onClick={() => markRow(row.label)}
            style={{
              cursor: "pointer", lineHeight: 1.1, marginBottom: 8,
              letterSpacing: `${row.size * 0.04}px`,
              fontSize: row.size * 0.36,
              fontWeight: 900,
              color: lastRow === row.label ? "var(--teal)" : "var(--white)",
              fontFamily: "monospace",
              transition: "color .15s",
              userSelect: "none",
            }}>
            {row.letters.join("  ")}
            <span style={{ fontSize: 11, color: "var(--muted)", fontFamily: "DM Sans", fontWeight: 400,
              marginLeft: 12, verticalAlign: "middle" }}>{row.label}</span>
          </div>
        ))}
        <p style={{ color: "var(--muted)", fontSize: 12, marginTop: 16 }}>
          👆 Tap / click the last row you can read clearly
        </p>
      </div>

      <button className="btn-primary" disabled={!lastRow} onClick={finishEye}
        style={{ width: "100%", padding: 14 }}>
        {currentEye === "right" ? "Continue with Left Eye →" : "Finish & Go to Questionnaire →"}
      </button>
    </div>
  );

  if (phase === "questionnaire") return (
    <div className="fade-up" style={{ maxWidth: 680, margin: "50px auto", padding: "0 20px" }}>
      <h2 style={{ fontFamily: "DM Serif Display", fontSize: 32, color: "var(--white)", marginBottom: 8 }}>
        Symptom Questionnaire
      </h2>
      <p style={{ color: "var(--muted)", marginBottom: 32 }}>Answer honestly for the most accurate assessment.</p>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {QUESTIONNAIRE.map(({ q, key, type, options }) => (
          <div className="card" key={key}>
            <p style={{ fontSize: 15, color: "var(--white)", marginBottom: 14, lineHeight: 1.5 }}>{q}</p>
            {type === "select" ? (
              <select value={answers[key] || ""} onChange={e => setAnswers(a => ({ ...a, [key]: e.target.value }))}>
                <option value="">Select an option…</option>
                {options.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <div style={{ display: "flex", gap: 12 }}>
                {["yes", "no", "sometimes"].map(v => (
                  <button key={v} onClick={() => setAnswers(a => ({ ...a, [key]: v }))}
                    style={{
                      flex: 1, padding: "10px 0",
                      borderRadius: 10,
                      border: answers[key] === v ? "2px solid var(--teal)" : "1.5px solid var(--border)",
                      background: answers[key] === v ? "var(--teal-dim)" : "var(--deep)",
                      color: answers[key] === v ? "var(--teal)" : "var(--muted)",
                      cursor: "pointer", fontFamily: "DM Sans", fontWeight: 500,
                      fontSize: 14, textTransform: "capitalize", transition: "all .15s",
                    }}>{v}</button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <button className="btn-primary"
        disabled={QUESTIONNAIRE.some(({ key }) => !answers[key])}
        onClick={computeScore}
        style={{ width: "100%", padding: 14, marginTop: 28, fontSize: 15 }}>
        View My Results →
      </button>
    </div>
  );

  if (phase === "result" && score) {
    const pct = score.score;
    const ring = pct >= 80 ? "var(--teal)" : pct >= 60 ? "var(--gold)" : "#ff6b6b";
    return (
      <div className="fade-up" style={{ maxWidth: 700, margin: "50px auto", padding: "0 20px" }}>
        <h2 style={{ fontFamily: "DM Serif Display", fontSize: 34, color: "var(--white)", marginBottom: 6 }}>
          Your Vision Report
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: 32 }}>
          Based on your Snellen test and symptom answers. Remember — consult an ophthalmologist for a full diagnosis.
        </p>

        {/* score gauge */}
        <div className="card" style={{ textAlign: "center", padding: "36px 28px", marginBottom: 24, position:"relative", overflow:"hidden" }}>
          <div style={{
            position:"absolute", top:-60, right:-60,
            width:200, height:200, borderRadius:"50%",
            background: `radial-gradient(circle, ${ring}22, transparent 70%)`,
          }} />
          <div style={{
            width: 140, height: 140, borderRadius: "50%",
            border: `6px solid ${ring}`,
            display: "flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
            margin: "0 auto 20px",
            boxShadow: `0 0 30px ${ring}44`,
          }}>
            <span style={{ fontSize: 36, fontWeight: 800, color: ring }}>{pct}</span>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>/ 100</span>
          </div>
          <div style={{ fontSize: 18, fontWeight: 600, color: "var(--white)", marginBottom: 8 }}>
            {pct >= 80 ? "Good Vision Health 🎉" : pct >= 60 ? "Moderate Concerns ⚠️" : "Significant Concerns — See a Doctor 🚨"}
          </div>
        </div>

        {/* per-eye results */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
          {[["Right Eye 👁", score.right], ["Left Eye 👁", score.left]].map(([label, val]) => (
            <div className="card" key={label}>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 8 }}>{label}</div>
              <div style={{ fontSize: 28, fontFamily: "DM Serif Display", color: "var(--teal)" }}>{val}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6, lineHeight:1.5 }}>{acuityNote(val)}</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ marginBottom: 28 }}>
          <h3 style={{ fontSize: 16, color: "var(--white)", marginBottom: 14 }}>Recommendations</h3>
          <ul style={{ listStyle: "none", display:"flex", flexDirection:"column", gap: 10 }}>
            {[
              pct < 80 && "Schedule a professional eye examination soon.",
              answers.blurryFar === "yes" && "Possible myopia (nearsightedness) — an ophthalmologist can check your distance prescription.",
              answers.blurryNear === "yes" && "Possible hyperopia (farsightedness) or presbyopia — reading glasses may help.",
              answers.eyeStrain === "yes" && "Follow the 20-20-20 rule: every 20 min, look 20 ft away for 20 seconds.",
              answers.halos === "yes" && "Halos around lights can indicate cataracts or astigmatism — worth checking.",
              (answers.lastExam === "More than 5 years ago" || answers.lastExam === "Never") && "You are overdue for an eye exam. Aim for one every 1–2 years.",
            ].filter(Boolean).map((rec, i) => (
              <li key={i} style={{ display:"flex", gap: 10, fontSize:14, color:"var(--text)", lineHeight:1.5 }}>
                <span style={{ color:"var(--teal)", marginTop:2 }}>→</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display:"flex", gap:12 }}>
          <button className="btn-primary" onClick={() => { setPhase("intro"); setResults({}); setAnswers({}); setCovered("left"); }}
            style={{ flex:1, padding:13 }}>
            Retake Test
          </button>
          <button className="btn-outline" onClick={() => {}} style={{ flex:1, padding:13 }}>
            Save to Prescriptions ✓
          </button>
        </div>
      </div>
    );
  }
  return null;
}

// ── PRESCRIPTIONS PAGE ─────────────────────────────────────────────────────────
const INIT_RX = [
  { id:1, date:"2024-03-15", type:"Glasses", rightSPH:"-1.50", rightCYL:"-0.50", rightAXIS:"180", leftSPH:"-1.75", leftCYL:"-0.25", leftAXIS:"175", ADD:"", notes:"Annual exam" },
  { id:2, date:"2023-02-20", type:"Contact Lenses", rightSPH:"-1.25", rightCYL:"", rightAXIS:"", leftSPH:"-1.50", leftCYL:"", leftAXIS:"", ADD:"", notes:"Daily disposables" },
];

function PrescriptionsPage({ testResult }) {
  const [rxList, setRxList] = useState(INIT_RX);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ date:"", type:"Glasses", rightSPH:"", rightCYL:"", rightAXIS:"", leftSPH:"", leftCYL:"", leftAXIS:"", ADD:"", notes:"" });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  function save() {
    if (!form.date || !form.rightSPH || !form.leftSPH) return;
    setRxList(r => [{ ...form, id: Date.now() }, ...r]);
    setShowForm(false);
    setForm({ date:"", type:"Glasses", rightSPH:"", rightCYL:"", rightAXIS:"", leftSPH:"", leftCYL:"", leftAXIS:"", ADD:"", notes:"" });
  }

  function remove(id) { setRxList(r => r.filter(x => x.id !== id)); }

  return (
    <div className="fade-up" style={{ maxWidth: 820, margin: "50px auto", padding: "0 20px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom: 32 }}>
        <div>
          <h2 style={{ fontFamily:"DM Serif Display", fontSize:34, color:"var(--white)" }}>My Prescriptions</h2>
          <p style={{ color:"var(--muted)", marginTop:4 }}>Track your eye prescriptions over time.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(s => !s)}>
          {showForm ? "Cancel" : "+ Add Prescription"}
        </button>
      </div>

      {showForm && (
        <div className="card fade-up" style={{ marginBottom: 28 }}>
          <h3 style={{ fontSize:17, color:"var(--white)", marginBottom: 20 }}>New Prescription</h3>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
            <div><label>Date</label><input type="date" value={form.date} onChange={e=>set("date",e.target.value)}/></div>
            <div><label>Type</label>
              <select value={form.type} onChange={e=>set("type",e.target.value)}>
                <option>Glasses</option><option>Contact Lenses</option><option>Both</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:13, color:"var(--teal)", fontWeight:600, marginBottom:10 }}>Right Eye (OD)</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
              <div><label>SPH</label><input placeholder="-1.00" value={form.rightSPH} onChange={e=>set("rightSPH",e.target.value)}/></div>
              <div><label>CYL</label><input placeholder="-0.50" value={form.rightCYL} onChange={e=>set("rightCYL",e.target.value)}/></div>
              <div><label>AXIS</label><input placeholder="180" value={form.rightAXIS} onChange={e=>set("rightAXIS",e.target.value)}/></div>
            </div>
          </div>

          <div style={{ marginBottom:16 }}>
            <div style={{ fontSize:13, color:"var(--gold)", fontWeight:600, marginBottom:10 }}>Left Eye (OS)</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
              <div><label>SPH</label><input placeholder="-1.00" value={form.leftSPH} onChange={e=>set("leftSPH",e.target.value)}/></div>
              <div><label>CYL</label><input placeholder="-0.50" value={form.leftCYL} onChange={e=>set("leftCYL",e.target.value)}/></div>
              <div><label>AXIS</label><input placeholder="180" value={form.leftAXIS} onChange={e=>set("leftAXIS",e.target.value)}/></div>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:16, marginBottom:20 }}>
            <div><label>ADD (reading)</label><input placeholder="+1.00" value={form.ADD} onChange={e=>set("ADD",e.target.value)}/></div>
            <div><label>Notes</label><input placeholder="Clinic name, doctor, etc." value={form.notes} onChange={e=>set("notes",e.target.value)}/></div>
          </div>

          <button className="btn-primary" onClick={save}>Save Prescription</button>
        </div>
      )}

      {rxList.length === 0 && (
        <div className="card" style={{ textAlign:"center", padding:"60px 20px", color:"var(--muted)" }}>
          No prescriptions yet. Add your first one above.
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {rxList.map((rx, i) => (
          <div key={rx.id} className="card" style={{ animation: `fadeUp .4s ease ${i*0.07}s both` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
              <div>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <span style={{ fontFamily:"DM Serif Display", fontSize:18, color:"var(--white)" }}>
                    {new Date(rx.date).toLocaleDateString("en-IN", { year:"numeric", month:"long", day:"numeric" })}
                  </span>
                  <span className="tag">{rx.type}</span>
                  {i === 0 && <span className="tag" style={{ background:"rgba(245,200,66,.1)", color:"var(--gold)", borderColor:"rgba(245,200,66,.25)" }}>Latest</span>}
                </div>
                {rx.notes && <div style={{ fontSize:13, color:"var(--muted)", marginTop:4 }}>{rx.notes}</div>}
              </div>
              <button onClick={() => remove(rx.id)} style={{
                background:"transparent", border:"none", color:"var(--muted)",
                cursor:"pointer", fontSize:16, padding:4,
              }} title="Delete">🗑</button>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[["Right Eye (OD)", "var(--teal)", rx.rightSPH, rx.rightCYL, rx.rightAXIS],
                ["Left Eye (OS)", "var(--gold)", rx.leftSPH, rx.leftCYL, rx.leftAXIS]].map(([label, color, sph, cyl, axis]) => (
                <div key={label} style={{
                  background:"var(--deep)", borderRadius:12, padding:"14px 18px",
                  border:`1px solid ${color}33`,
                }}>
                  <div style={{ fontSize:12, color, fontWeight:600, marginBottom:10 }}>{label}</div>
                  <div style={{ display:"flex", gap:20 }}>
                    {[["SPH", sph], ["CYL", cyl], ["AXIS", axis]].map(([k,v]) => (
                      <div key={k}>
                        <div style={{ fontSize:11, color:"var(--muted)" }}>{k}</div>
                        <div style={{ fontWeight:700, fontSize:15, color:"var(--white)", marginTop:2 }}>{v || "—"}</div>
                      </div>
                    ))}
                  </div>
                  {rx.ADD && <div style={{ marginTop:8, fontSize:12, color:"var(--muted)" }}>ADD: <strong style={{color:"var(--text)"}}>{rx.ADD}</strong></div>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CLINICS PAGE ───────────────────────────────────────────────────────────────
const CLINICS = [
  { name:"LV Prasad Eye Institute", addr:"L V Prasad Marg, Banjara Hills, Hyderabad", rating:4.9, dist:"2.1 km", phone:"+91 40 3061 2345", specialty:"Cornea, Retina, Glaucoma", wait:"~15 min", open:true },
  { name:"Maxivision Eye Hospital", addr:"Road No 2, Banjara Hills, Hyderabad", rating:4.7, dist:"3.4 km", phone:"+91 40 4444 5555", specialty:"LASIK, Cataract, Paediatric", wait:"~30 min", open:true },
  { name:"Centre for Sight", addr:"Punjagutta, Hyderabad", rating:4.6, dist:"5.2 km", phone:"+91 40 4499 2222", specialty:"Refractive surgery, Retina", wait:"~45 min", open:false },
  { name:"Sarojini Devi Eye Hospital", addr:"Nampally, Hyderabad", rating:4.4, dist:"6.8 km", phone:"+91 40 2461 3001", specialty:"General Ophthalmology", wait:"~60 min", open:true },
  { name:"Vasan Eye Care", addr:"Ameerpet, Hyderabad", rating:4.3, dist:"4.1 km", phone:"+91 40 4200 0000", specialty:"Glasses, Contacts, LASIK", wait:"~20 min", open:true },
];

function ClinicsPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = CLINICS.filter(c =>
    (filter === "open" ? c.open : true) &&
    (search === "" || c.name.toLowerCase().includes(search.toLowerCase()) || c.specialty.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="fade-up" style={{ maxWidth:820, margin:"50px auto", padding:"0 20px" }}>
      <h2 style={{ fontFamily:"DM Serif Display", fontSize:34, color:"var(--white)", marginBottom:6 }}>Find Eye Clinics</h2>
      <p style={{ color:"var(--muted)", marginBottom:28 }}>
        Showing clinics near <strong style={{ color:"var(--teal)" }}>Hyderabad, Telangana</strong>. Enable location for precise results.
      </p>

      <div style={{ display:"flex", gap:12, marginBottom:28, flexWrap:"wrap" }}>
        <input placeholder="Search by name or specialty…" value={search} onChange={e=>setSearch(e.target.value)}
          style={{ flex:1, minWidth:200 }} />
        <div style={{ display:"flex", gap:8 }}>
          {["all","open"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{
                padding:"11px 20px", borderRadius:10, cursor:"pointer",
                fontFamily:"DM Sans", fontWeight:500, fontSize:14,
                border: filter===f ? "1.5px solid var(--teal)" : "1.5px solid var(--border)",
                background: filter===f ? "var(--teal-dim)" : "var(--deep)",
                color: filter===f ? "var(--teal)" : "var(--muted)",
                transition:"all .15s",
              }}>
              {f === "all" ? "All Clinics" : "Open Now"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
        {filtered.map((c, i) => (
          <div key={c.name} className="card" style={{
            display:"grid", gridTemplateColumns:"1fr auto",
            gap:16, animation:`fadeUp .4s ease ${i*0.08}s both`,
          }}>
            <div>
              <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:6 }}>
                <span style={{ fontFamily:"DM Serif Display", fontSize:19, color:"var(--white)" }}>{c.name}</span>
                <span style={{
                  fontSize:11, fontWeight:600, padding:"2px 8px", borderRadius:6,
                  background: c.open ? "rgba(0,201,167,.12)" : "rgba(255,107,107,.1)",
                  color: c.open ? "var(--teal)" : "#ff6b6b",
                  border: `1px solid ${c.open ? "rgba(0,201,167,.25)" : "rgba(255,107,107,.25)"}`,
                }}>{c.open ? "Open" : "Closed"}</span>
              </div>

              <div style={{ fontSize:13, color:"var(--muted)", marginBottom:8 }}>📍 {c.addr}</div>

              <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:10 }}>
                {c.specialty.split(", ").map(s => (
                  <span key={s} className="tag" style={{ fontSize:11 }}>{s}</span>
                ))}
              </div>

              <div style={{ display:"flex", gap:20, fontSize:13 }}>
                <span style={{ color:"var(--muted)" }}>⏱ Wait: <strong style={{color:"var(--text)"}}>{c.wait}</strong></span>
                <span style={{ color:"var(--muted)" }}>📞 <a href={`tel:${c.phone}`} style={{color:"var(--teal)", textDecoration:"none"}}>{c.phone}</a></span>
              </div>
            </div>

            <div style={{ display:"flex", flexDirection:"column", gap:10, alignItems:"flex-end", justifyContent:"center" }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:22, fontWeight:800, color:"var(--gold)" }}>⭐ {c.rating}</div>
                <div style={{ fontSize:11, color:"var(--muted)" }}>rating</div>
              </div>
              <div style={{ fontSize:13, color:"var(--muted)", textAlign:"center" }}>{c.dist}</div>
              <button className="btn-outline" style={{ padding:"8px 16px", fontSize:13 }}
                onClick={() => alert(`Booking at ${c.name} — integrate with a real booking API!`)}>
                Book Visit
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card" style={{ textAlign:"center", padding:"50px", color:"var(--muted)" }}>
            No clinics match your search.
          </div>
        )}
      </div>

      <div className="card" style={{ marginTop:28, background:"var(--teal-dim)", border:"1px solid rgba(0,201,167,.2)" }}>
        <div style={{ display:"flex", gap:12, alignItems:"center" }}>
          <span style={{ fontSize:28 }}>📍</span>
          <div>
            <div style={{ fontWeight:600, color:"var(--white)", marginBottom:4 }}>Enable Precise Location</div>
            <div style={{ fontSize:13, color:"var(--muted)" }}>Allow location access to see clinics sorted by your actual distance and get real-time availability.</div>
          </div>
          <button className="btn-primary" style={{ marginLeft:"auto", whiteSpace:"nowrap" }}
            onClick={() => navigator.geolocation?.getCurrentPosition(() => alert("Location enabled!"))}>
            Enable
          </button>
        </div>
      </div>
    </div>
  );
}

// ── APP ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("test");
  const [testResult, setTestResult] = useState(null);

  return (
    <>
      <GlobalStyle />
      <div style={{ minHeight:"100vh" }}>
        <Nav page={page} setPage={setPage} />

        {/* hero strip */}
        {page === "test" && (
          <div style={{
            background:"linear-gradient(135deg, #0d1f3c 0%, #0a2440 50%, #0e2235 100%)",
            borderBottom:"1px solid var(--border)",
            padding:"18px 32px",
            display:"flex", alignItems:"center", gap:16,
          }}>
            <div style={{
              width:8, height:8, borderRadius:"50%", background:"var(--teal)",
              boxShadow:"0 0 0 3px rgba(0,201,167,.2)",
              animation:"pulse-ring 2s ease infinite",
            }}/>
            <p style={{ fontSize:13, color:"var(--muted)" }}>
              ⚠️ <strong style={{ color:"var(--gold)" }}>Disclaimer:</strong> This tool is for self-awareness only and does not replace a professional ophthalmic examination. Consult a licensed ophthalmologist for diagnosis and treatment.
            </p>
          </div>
        )}

        {page === "test"          && <EyeTestPage onSaveResult={setTestResult} />}
        {page === "prescriptions" && <PrescriptionsPage testResult={testResult} />}
        {page === "clinics"       && <ClinicsPage />}

        <footer style={{
          borderTop:"1px solid var(--border)", padding:"24px 32px",
          display:"flex", justifyContent:"space-between", alignItems:"center",
          marginTop:60, color:"var(--muted)", fontSize:12,
        }}>
          <span>© 2026 VisionCheck — Not a medical device</span>
          <span>Made with ❤️ for eye health awareness</span>
        </footer>
      </div>
    </>
  );
}
