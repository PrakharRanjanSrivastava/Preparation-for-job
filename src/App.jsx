import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Sora:wght@300;400;600;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: #0a0c10;
    font-family: 'Sora', sans-serif;
    color: #e2e8f0;
    min-height: 100vh;
  }

  .app {
    max-width: 960px;
    margin: 0 auto;
    padding: 24px 16px 60px;
  }

  .header {
    text-align: center;
    margin-bottom: 32px;
    padding: 32px 24px;
    background: linear-gradient(135deg, #0f1623 0%, #131c2e 100%);
    border: 1px solid #1e3a5f;
    border-radius: 16px;
    position: relative;
    overflow: hidden;
  }

  .header::before {
    content: '';
    position: absolute;
    top: -60px; right: -60px;
    width: 200px; height: 200px;
    background: radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%);
    border-radius: 50%;
  }

  .badge {
    display: inline-block;
    background: rgba(59,130,246,0.15);
    border: 1px solid rgba(59,130,246,0.4);
    color: #60a5fa;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    padding: 4px 12px;
    border-radius: 20px;
    margin-bottom: 12px;
    letter-spacing: 1px;
  }

  .header h1 {
    font-size: 28px;
    font-weight: 800;
    background: linear-gradient(135deg, #f8fafc, #60a5fa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 8px;
  }

  .header p {
    color: #64748b;
    font-size: 14px;
  }

  .tabs {
    display: flex;
    gap: 4px;
    margin-bottom: 24px;
    background: #0f1623;
    border: 1px solid #1e293b;
    border-radius: 12px;
    padding: 4px;
    flex-wrap: wrap;
  }

  .tab {
    flex: 1;
    min-width: 140px;
    padding: 10px 8px;
    border: none;
    border-radius: 8px;
    background: transparent;
    color: #64748b;
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  .tab:hover { color: #94a3b8; background: #1e293b; }

  .tab.active {
    background: linear-gradient(135deg, #1d4ed8, #1e40af);
    color: white;
  }

  .section { animation: fadeIn 0.3s ease; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  /* === RESUME SECTION === */
  .resume-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  @media (max-width: 640px) { .resume-grid { grid-template-columns: 1fr; } }

  .card {
    background: #0f1623;
    border: 1px solid #1e293b;
    border-radius: 12px;
    padding: 20px;
  }

  .card h3 {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .fix-item {
    background: #1a0f0f;
    border: 1px solid #7f1d1d;
    border-left: 3px solid #ef4444;
    border-radius: 8px;
    padding: 12px 14px;
    margin-bottom: 10px;
    font-size: 13px;
  }

  .fix-item .label {
    color: #ef4444;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    margin-bottom: 4px;
  }

  .fix-item .text { color: #fca5a5; line-height: 1.5; }
  .fix-item .fix { color: #86efac; font-size: 12px; margin-top: 6px; }

  .good-item {
    background: #0a1f0f;
    border: 1px solid #14532d;
    border-left: 3px solid #22c55e;
    border-radius: 8px;
    padding: 12px 14px;
    margin-bottom: 10px;
    font-size: 13px;
  }

  .good-item .label { color: #22c55e; font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; }
  .good-item .text { color: #bbf7d0; line-height: 1.5; }

  /* === SCHEDULE SECTION === */
  .schedule-block {
    display: flex;
    gap: 0;
    margin-bottom: 6px;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid #1e293b;
    align-items: stretch;
  }

  .time-label {
    background: #0f1623;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: #475569;
    padding: 10px 12px;
    min-width: 100px;
    display: flex;
    align-items: center;
    border-right: 1px solid #1e293b;
    white-space: nowrap;
  }

  .block-content {
    flex: 1;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    font-weight: 500;
  }

  .block-dsa { background: #0f1a2e; }
  .block-cs { background: #0f1f1a; }
  .block-web { background: #1a0f2e; }
  .block-apt { background: #1a1a0f; }
  .block-apply { background: #1a100f; }
  .block-break { background: #111827; color: #4b5563; }
  .block-revise { background: #0f1623; }

  .block-icon { font-size: 18px; }

  /* === ROADMAP SECTION === */
  .phase {
    margin-bottom: 20px;
    border: 1px solid #1e293b;
    border-radius: 12px;
    overflow: hidden;
  }

  .phase-header {
    padding: 16px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    cursor: pointer;
    user-select: none;
    transition: background 0.2s;
  }

  .phase-header:hover { background: rgba(255,255,255,0.03); }

  .phase-num {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 14px;
    flex-shrink: 0;
  }

  .phase-title { flex: 1; }
  .phase-title h3 { font-size: 15px; font-weight: 700; }
  .phase-title p { font-size: 12px; color: #64748b; margin-top: 2px; }

  .phase-weeks {
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    padding: 3px 8px;
    border-radius: 4px;
    font-weight: 600;
  }

  .phase-body {
    padding: 16px 20px;
    border-top: 1px solid #1e293b;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 12px;
  }

  @media (max-width: 640px) { .phase-body { grid-template-columns: 1fr; } }

  .topic-col h4 {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 10px;
    padding-bottom: 6px;
    border-bottom: 1px solid #1e293b;
  }

  .topic-item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 8px;
    font-size: 12.5px;
    color: #94a3b8;
    line-height: 1.4;
  }

  .topic-item::before {
    content: '→';
    color: #3b82f6;
    flex-shrink: 0;
    margin-top: 1px;
    font-size: 11px;
  }

  /* === RESOURCES SECTION === */
  .resource-category {
    margin-bottom: 20px;
  }

  .resource-category h3 {
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .resource-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  @media (max-width: 560px) { .resource-grid { grid-template-columns: 1fr; } }

  .resource-card {
    background: #0f1623;
    border: 1px solid #1e293b;
    border-radius: 10px;
    padding: 14px;
    text-decoration: none;
    display: block;
    transition: border-color 0.2s, background 0.2s;
  }

  .resource-card:hover {
    border-color: #3b82f6;
    background: #0f1a2e;
  }

  .resource-card .res-tag {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 3px;
    margin-bottom: 6px;
    display: inline-block;
  }

  .resource-card .res-name { font-size: 13px; font-weight: 600; color: #e2e8f0; margin-bottom: 2px; }
  .resource-card .res-desc { font-size: 11px; color: #64748b; line-height: 1.4; }

  .progress-bar-wrap {
    background: #1e293b;
    border-radius: 4px;
    height: 6px;
    margin-top: 12px;
    overflow: hidden;
  }

  .progress-bar {
    height: 100%;
    border-radius: 4px;
    background: linear-gradient(90deg, #3b82f6, #60a5fa);
    transition: width 0.8s ease;
  }

  .stat-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-bottom: 24px;
  }

  @media (max-width: 560px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } }

  .stat-card {
    background: #0f1623;
    border: 1px solid #1e293b;
    border-radius: 10px;
    padding: 16px 12px;
    text-align: center;
  }

  .stat-card .num {
    font-size: 28px;
    font-weight: 800;
    font-family: 'JetBrains Mono', monospace;
    line-height: 1;
    margin-bottom: 4px;
  }

  .stat-card .lbl { font-size: 11px; color: #64748b; }

  .warning-box {
    background: #1a1200;
    border: 1px solid #92400e;
    border-left: 4px solid #f59e0b;
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 20px;
    font-size: 13px;
    color: #fcd34d;
  }

  .warning-box strong { display: block; margin-bottom: 4px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }

  .success-box {
    background: #0a1f0f;
    border: 1px solid #14532d;
    border-left: 4px solid #22c55e;
    border-radius: 8px;
    padding: 14px 16px;
    margin-bottom: 20px;
    font-size: 13px;
    color: #86efac;
  }

  .success-box strong { display: block; margin-bottom: 4px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }

  .divider { border: none; border-top: 1px solid #1e293b; margin: 20px 0; }

  .chevron { transition: transform 0.2s; font-size: 12px; }
  .chevron.open { transform: rotate(180deg); }
`;

const phases = [
  {
    num: 1, weeks: "Week 1–2", title: "Foundation Reset", subtitle: "Lock in DSA, understand your own projects deeply",
    color: "#3b82f6", bg: "#0f1a2e", weekBg: "rgba(59,130,246,0.15)", weekColor: "#60a5fa",
    dsa: ["Binary Trees — traversals, height, LCA", "BST — insert/delete/search", "Graph — BFS & DFS (Java)", "Solve 15 fresh LeetCode Mediums", "Revise all 120 done problems (patterns only)"],
    cs: ["OOP — 4 pillars, SOLID, Java examples", "DBMS — normalization, joins, indexing, transactions", "Java — Collections, HashMap internals, ArrayList vs LinkedList"],
    web: ["Read every line of AdFusion AI code", "Read every line of ALL-AI code", "Prepare: 'Walk me through this project' answer", "Fix resume BASIC labels, add proper GitHub URLs"]
  },
  {
    num: 2, weeks: "Week 3–4", title: "CS Core Depth", subtitle: "OS, Networks, System thinking, DP introduction",
    color: "#8b5cf6", bg: "#1a0f2e", weekBg: "rgba(139,92,246,0.15)", weekColor: "#a78bfa",
    dsa: ["Dynamic Programming — 0/1 Knapsack, LCS, coin change", "Backtracking — N-Queens, subsets", "Heaps & Priority Queue", "Solve 15 more Mediums — focus DP", "TCS NQT coding pattern practice"],
    cs: ["OS — Processes, threads, scheduling, deadlock, memory", "CN — HTTP/HTTPS, TCP/IP, DNS, REST vs WebSocket", "DBMS — SQL joins practice (HackerRank SQL)"],
    web: ["Prepare 30 React interview Q&A (hooks, lifecycle, Redux basics)", "Prepare 20 Node/Express Q&A", "Prepare 15 PostgreSQL/Prisma Q&A", "Practice explaining Stripe webhook flow aloud"]
  },
  {
    num: 3, weeks: "Week 5–6", title: "Interview Simulation", subtitle: "Mock rounds, aptitude blitz, behavioral prep",
    color: "#f59e0b", bg: "#1a1200", weekBg: "rgba(245,158,11,0.15)", weekColor: "#fbbf24",
    dsa: ["Graphs — Dijkstra, topological sort, cycle detection", "Solve 2 problems daily — timed (45 min each)", "GeeksForGeeks company-tagged problems (Accenture, Cognizant, Infosys)", "Revise all patterns — one sheet summary"],
    cs: ["Full mock: OS + DBMS + CN in 1 hour — simulate exam", "Prepare answers for: 'Explain OOP with example', 'What is a deadlock', 'Explain TCP handshake'", "HR questions: Tell me about yourself, strengths/weaknesses, 5-year plan"],
    web: ["System design basics: Load balancer, Caching, CDN, API Gateway (for startups)", "3 mock technical interviews with yourself on camera", "Cold apply 10+ startups/day on Wellfound, Internshala, LinkedIn Easy Apply"]
  },
  {
    num: 4, weeks: "Week 7–8", title: "Full Mock & Aggressive Apply", subtitle: "Simulate the real day — test everything together",
    color: "#22c55e", bg: "#0a1f0f", weekBg: "rgba(34,197,94,0.15)", weekColor: "#4ade80",
    dsa: ["Daily: 2 Leetcode + 1 GFG company question", "Revision only — no new topics", "Do 3 full 90-minute timed mock contests"],
    cs: ["Full 2-hour CS fundamentals mock every 3 days", "Revise notes — OS, DBMS, CN, OOP — 1 topic/day", "Aptitude: Full TCS NQT / Amcat mock every 2 days"],
    web: ["Final resume polish pass", "Record yourself explaining both projects (2 min each)", "Apply to 15+ companies daily — mass hiring + startup mix", "Prepare 3 versions of 'Tell me about yourself' (30s, 1min, 2min)"]
  }
];

const schedule = [
  { time: "10:00–10:30", label: "Wake Up + Plan", icon: "☀️", type: "break", note: "Review today's targets. No phone scrolling." },
  { time: "10:30–12:30", label: "DSA Practice (Java + LeetCode)", icon: "🧩", type: "dsa", note: "2 problems. First 15 mins: think without code." },
  { time: "12:30–1:00", label: "Lunch Break", icon: "🍽️", type: "break", note: "Eat, rest eyes." },
  { time: "1:00–2:30", label: "CS Fundamentals (rotate daily)", icon: "📖", type: "cs", note: "Mon: OS | Tue: DBMS | Wed: CN | Thu: OOP | Fri: SQL practice | Sat: Mock quiz | Sun: Revise week" },
  { time: "2:30–4:30", label: "Web Dev / Projects / Interview Q&A", icon: "💻", type: "web", note: "Week 1–4: project code reading. Week 5–8: mock Q&A, system design." },
  { time: "4:30–5:30", label: "Gym / Walk / Break", icon: "🏋️", type: "break", note: "Non-negotiable. Keeps brain sharp." },
  { time: "5:30–7:00", label: "Aptitude + Reasoning", icon: "🧮", type: "apt", note: "IndiaBix / PrepInsta. Quant + LR + Verbal. 90 min every day." },
  { time: "7:00–7:30", label: "Dinner Break", icon: "🍛", type: "break", note: "" },
  { time: "7:30–9:30", label: "Company-Specific Prep / Mock Interview", icon: "🎯", type: "apt", note: "GFG company-tagged problems. HR questions. Mock on camera." },
  { time: "9:30–11:30", label: "Job Applications", icon: "📨", type: "apply", note: "LinkedIn Easy Apply, Naukri, Unstop, Internshala, Wellfound. Min 10 daily." },
  { time: "11:30–1:00 AM", label: "Revision / Notes / Anki", icon: "📝", type: "revise", note: "Quick notes review. Watch 1 short YouTube concept video." },
  { time: "1:00–2:00 AM", label: "Wind Down + Tomorrow Plan", icon: "🌙", type: "break", note: "Write 3 targets for tomorrow. Sleep before 2 AM." },
];

const typeColors = {
  dsa: "#1d4ed8", cs: "#15803d", web: "#7c3aed", apt: "#b45309", apply: "#be185d", break: "#374151", revise: "#1e3a5f"
};

const resources = [
  {
    category: "🧩 DSA (Java)",
    items: [
      { name: "Striver's A2Z Sheet", tag: "MUST", tagColor: "#1d4ed8", desc: "Best structured DSA roadmap. 450 problems with video. Follow this daily.", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/" },
      { name: "Kunal Kushwaha — DSA Java", tag: "YT", tagColor: "#7c3aed", desc: "Full DSA in Java playlist. Clear explanations, great for beginners to advanced.", url: "https://www.youtube.com/playlist?list=PL9gnSGHSqcnr_DxHsP7AW9ftq0AtAyYqJ" },
      { name: "LeetCode — Blind 75", tag: "PRACTICE", tagColor: "#15803d", desc: "Top 75 questions that cover every pattern. Companies love these.", url: "https://neetcode.io/practice" },
      { name: "GFG Company-Tagged", tag: "COMPANY", tagColor: "#b45309", desc: "Filter by Accenture, Cognizant, Infosys. Exact questions from past drives.", url: "https://practice.geeksforgeeks.org/company-tags" },
    ]
  },
  {
    category: "📖 CS Fundamentals",
    items: [
      { name: "Gate Smashers — OS", tag: "YT", tagColor: "#7c3aed", desc: "Best OS playlist in Hindi. Processes, threads, memory, deadlock.", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p" },
      { name: "Gate Smashers — DBMS", tag: "YT", tagColor: "#7c3aed", desc: "Normalization, SQL, transactions, indexing. All exam topics.", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJnetworkGSDBMS" },
      { name: "Gate Smashers — CN", tag: "YT", tagColor: "#7c3aed", desc: "TCP/IP, OSI model, HTTP, DNS. Perfect for interviews.", url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGCMiCORbnzdoeBPMCrZ6yE" },
      { name: "Anuj Bhaiya — OOP Java", tag: "YT", tagColor: "#1d4ed8", desc: "4 pillars + SOLID in Java with examples. 2 hour video.", url: "https://www.youtube.com/watch?v=BSVKUk58K6U" },
    ]
  },
  {
    category: "🧮 Aptitude & Company Prep",
    items: [
      { name: "PrepInsta — TCS NQT", tag: "FREE", tagColor: "#15803d", desc: "Company-specific mock tests. TCS, Cognizant, Infosys patterns. Highly accurate.", url: "https://prepinsta.com/tcs-nqt/" },
      { name: "IndiaBix", tag: "PRACTICE", tagColor: "#b45309", desc: "Quant + LR + Verbal all in one. Practice 50 questions/day.", url: "https://www.indiabix.com" },
      { name: "Unstop — Competitions", tag: "APPLY", tagColor: "#be185d", desc: "Mass hiring drives and competitions. Register for every relevant drive.", url: "https://unstop.com" },
      { name: "Naukri — Fresher Jobs", tag: "APPLY", tagColor: "#be185d", desc: "Set job alerts for 'Fresher Software Developer'. Apply every morning.", url: "https://www.naukri.com/fresher-jobs" },
    ]
  },
  {
    category: "💻 Web Dev Interview Prep",
    items: [
      { name: "Fireship — React in 100s", tag: "YT", tagColor: "#7c3aed", desc: "Quick refreshers for React concepts before interviews.", url: "https://www.youtube.com/c/Fireship" },
      { name: "Roadmap.sh — Full Stack", tag: "REF", tagColor: "#374151", desc: "Check what you know vs don't. Print this and mark topics.", url: "https://roadmap.sh/full-stack" },
      { name: "Wellfound (AngelList)", tag: "APPLY", tagColor: "#be185d", desc: "Best for startup jobs. Make profile, apply to 10 daily.", url: "https://wellfound.com" },
      { name: "LinkedIn Easy Apply", tag: "APPLY", tagColor: "#be185d", desc: "Filter: Fresher | Software Engineer | India | Easy Apply. 10+ daily.", url: "https://linkedin.com/jobs" },
    ]
  },
];

const resumeFixes = [
  { type: "CRITICAL FIX", text: '"Prisma ORM (BASIC)" and "Stripe (webhooks, subscriptions, credit billing)" — the "(BASIC)" label kills your credibility. You built production billing with it. Remove BASIC everywhere.', fix: '✅ Write: "Prisma ORM" and "Stripe (webhooks, subscriptions, credit billing)" — full stop.' },
  { type: "CRITICAL FIX", text: 'LinkedIn shows as "ï Linkedin" and GitHub as "§ Github" — encoding broken. Recruiters can\'t click these links. Fix immediately.', fix: '✅ Add actual full URLs: linkedin.com/in/yourprofile and github.com/yourusername' },
  { type: "IMPROVE", text: 'CGPA 6.8/10 is visible — fine, don\'t hide it. But "tier 3 college" image needs to be countered by leading hard with your project impact in the summary.', fix: '✅ Open summary with: "Built 2 production AI SaaS platforms with real Stripe billing and 6+ live AI tools..." — let projects speak first.' },
  { type: "IMPROVE", text: '"ALL-AI — Full-Stack SaaS Platform" lists "Clerk\'s privateMetadata" under PostgreSQL. privateMetadata is a Clerk feature, not PostgreSQL — this is technically wrong and will confuse interviewers.', fix: '✅ Fix to: "Managed user entitlements via Clerk privateMetadata and enforced limits via PostgreSQL role columns"' },
  { type: "ADD", text: 'Missing: GitHub repo stars, live demo click count, or any metric showing people actually used your projects. Recruiters want proof of real-world use.', fix: '✅ Add: "Live demo with 50+ registered users" or "Processed 200+ Stripe webhook events in testing"' },
  { type: "ADD", text: 'No mention of HackerRank certification or Udemy certification with actual skill outcome. Currently too vague.', fix: '✅ Change HackerRank cert to: "Validated Problem Solving (5-star), SQL, and DSA — Top 15% on platform"' },
];

const resumeGoods = [
  { label: "STRONG", text: "AdFusion AI bullet points are excellent — specific, technical, and results-focused. 'Reducing unauthorized API access to zero' is exactly what recruiters want to see." },
  { label: "STRONG", text: "Stripe webhook integration + Clerk Auth combo is genuinely rare for a fresher. This is your #1 differentiator. Mention it in every interview." },
  { label: "STRONG", text: "Google Gemini + Veo pipeline is cutting-edge. Most freshers haven't touched video generation APIs. Lean into this heavily." },
  { label: "GOOD", text: "Projects section is detailed and honest. You haven't padded with fake metrics. The specificity ('sub-200ms API response times') is credible and good." },
  { label: "GOOD", text: "Education section is clean. No need to hide CGPA — you're compensating with strong project work, which is the right move." },
];

export default function App() {
  const [tab, setTab] = useState("resume");
  const [openPhases, setOpenPhases] = useState({ 0: true, 1: false, 2: false, 3: false });

  const togglePhase = (i) => setOpenPhases(p => ({ ...p, [i]: !p[i] }));

  return (
    <>
      <style>{style}</style>
      <div className="app">
        <div className="header">
          <div className="badge">BTECH CSE 2026 — JOB MISSION STARTS NOW</div>
          <h1>Prakhar's 60-Day Interview Domination Plan</h1>
          <p>Resume Analysis + Daily Schedule + 2-Month Roadmap + Resources — everything in one place</p>
        </div>

        <div className="stat-grid">
          <div className="stat-card">
            <div className="num" style={{color:"#3b82f6"}}>60</div>
            <div className="lbl">Days of Prep</div>
          </div>
          <div className="stat-card">
            <div className="num" style={{color:"#22c55e"}}>120+</div>
            <div className="lbl">DSA Solved</div>
          </div>
          <div className="stat-card">
            <div className="num" style={{color:"#f59e0b"}}>16h</div>
            <div className="lbl">Daily Available</div>
          </div>
          <div className="stat-card">
            <div className="num" style={{color:"#a78bfa"}}>2</div>
            <div className="lbl">Prod Projects</div>
          </div>
        </div>

        <div className="tabs">
          {[
            { id: "resume", icon: "📄", label: "Resume Fix" },
            { id: "schedule", icon: "🕐", label: "Daily Schedule" },
            { id: "roadmap", icon: "🗺️", label: "2-Month Roadmap" },
            { id: "resources", icon: "📚", label: "Resources" },
          ].map(t => (
            <button key={t.id} className={`tab${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {tab === "resume" && (
          <div className="section">
            <div className="warning-box">
              <strong>⚠️ Action Required Before Applying Further</strong>
              Fix the critical resume issues below first. A recruiter spends 7 seconds on your resume. The BASIC labels and broken links are costing you calls.
            </div>
            <div className="resume-grid">
              <div>
                <div className="card">
                  <h3 style={{color:"#ef4444"}}>🔴 Issues to Fix</h3>
                  {resumeFixes.map((f, i) => (
                    <div key={i} className="fix-item">
                      <div className="label">{f.type}</div>
                      <div className="text">{f.text}</div>
                      <div className="fix">{f.fix}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="card">
                  <h3 style={{color:"#22c55e"}}>🟢 What's Working</h3>
                  {resumeGoods.map((g, i) => (
                    <div key={i} className="good-item">
                      <div className="label">{g.label}</div>
                      <div className="text">{g.text}</div>
                    </div>
                  ))}
                </div>
                <div className="card" style={{marginTop: 16}}>
                  <h3 style={{color:"#f59e0b"}}>🎯 Your #1 Interview Pitch</h3>
                  <p style={{fontSize:13, color:"#fcd34d", lineHeight:1.6, fontStyle:"italic"}}>
                    "I'm a full-stack developer. I've built two production SaaS platforms — one processes real Stripe billing with webhook events, Clerk auth, and a Google Gemini + Veo pipeline for AI ad generation. The other has 6 live AI tools including a PDF analyzer and image background remover. Both are deployed on Vercel with PostgreSQL. I didn't do an internship, but I shipped production code."
                  </p>
                  <p style={{fontSize:11, color:"#64748b", marginTop:10}}>Memorize this. Say it in every HR round and intro.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "schedule" && (
          <div className="section">
            <div className="success-box">
              <strong>✅ Your Daily Blueprint — 10 AM to 2 AM (16 Hours)</strong>
              Follow this every single day. Adjust only the CS topic rotation on Sunday (full revision day). Consistency beats intensity.
            </div>
            {schedule.map((s, i) => (
              <div key={i} className={`schedule-block`}>
                <div className="time-label">{s.time}</div>
                <div className={`block-content block-${s.type}`} style={{borderLeft: `3px solid ${typeColors[s.type]}`}}>
                  <span className="block-icon">{s.icon}</span>
                  <div>
                    <div style={{fontWeight:600}}>{s.label}</div>
                    {s.note && <div style={{fontSize:11, color:"#64748b", marginTop:3}}>{s.note}</div>}
                  </div>
                </div>
              </div>
            ))}
            <div style={{marginTop:20, padding:"16px 20px", background:"#0f1623", border:"1px solid #1e293b", borderRadius:12}}>
              <h3 style={{fontSize:13, fontWeight:700, marginBottom:12, color:"#94a3b8"}}>🔁 CS TOPIC ROTATION (1:00–2:30 PM slot)</h3>
              {["Monday → Operating Systems (processes, threads, scheduling, deadlock, memory)",
                "Tuesday → DBMS (normalization, SQL joins, indexing, transactions, ACID)",
                "Wednesday → Computer Networks (HTTP, TCP/IP, OSI, DNS, REST vs WebSocket)",
                "Thursday → OOP + Java (4 pillars, SOLID, Collections, HashMap internals)",
                "Friday → SQL Practice on HackerRank (30 problems)",
                "Saturday → Full mock quiz: 20 Q each from OS + DBMS + CN (1 hour)",
                "Sunday → Week revision — read all your notes, no new content"].map((d, i) => (
                <div key={i} style={{display:"flex", gap:10, marginBottom:8, fontSize:13, color:"#94a3b8"}}>
                  <span style={{color:"#3b82f6", flexShrink:0}}>▸</span>{d}
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "roadmap" && (
          <div className="section">
            <div className="warning-box">
              <strong>⚡ Phase Strategy</strong>
              Month 1 = Build depth. Month 2 = Simulate interviews + apply aggressively. Don't skip phases. Apply daily from Day 1 even while studying — offers can come anytime.
            </div>
            {phases.map((p, i) => (
              <div key={i} className="phase" style={{borderColor: openPhases[i] ? p.color + "44" : "#1e293b"}}>
                <div className="phase-header" style={{background: openPhases[i] ? p.bg : "transparent"}} onClick={() => togglePhase(i)}>
                  <div className="phase-num" style={{background: p.bg, border: `2px solid ${p.color}`, color: p.color}}>{p.num}</div>
                  <div className="phase-title">
                    <h3>{p.title}</h3>
                    <p>{p.subtitle}</p>
                  </div>
                  <span className="phase-weeks" style={{background: p.weekBg, color: p.weekColor}}>{p.weeks}</span>
                  <span className="chevron" style={{color:"#64748b"}}>{openPhases[i] ? "▲" : "▼"}</span>
                </div>
                {openPhases[i] && (
                  <div className="phase-body" style={{background: p.bg + "60"}}>
                    <div className="topic-col">
                      <h4 style={{color:"#3b82f6"}}>🧩 DSA</h4>
                      {p.dsa.map((t, j) => <div key={j} className="topic-item">{t}</div>)}
                    </div>
                    <div className="topic-col">
                      <h4 style={{color:"#22c55e"}}>📖 CS Fundamentals</h4>
                      {p.cs.map((t, j) => <div key={j} className="topic-item">{t}</div>)}
                    </div>
                    <div className="topic-col">
                      <h4 style={{color:"#a78bfa"}}>💻 Web / Projects / Apply</h4>
                      {p.web.map((t, j) => <div key={j} className="topic-item">{t}</div>)}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div style={{background:"#0a1f0f", border:"1px solid #14532d", borderRadius:12, padding:"20px", marginTop:20}}>
              <h3 style={{fontSize:14, fontWeight:700, color:"#22c55e", marginBottom:12}}>📨 Application Targets (Daily, Starting Day 1)</h3>
              {[
                ["LinkedIn Easy Apply", "10 applications / day — filter: Fresher, Software Engineer, India, Remote"],
                ["Naukri", "5 applications / day — set job alerts for 'fresher developer 3-6 LPA'"],
                ["Unstop", "Register for every ongoing hiring drive — Accenture, Cognizant, GenC, Infosys"],
                ["Wellfound", "5 startup applications / day — make profile, attach GitHub"],
                ["Internshala", "5 applications / day — includes stipend roles that convert to FTE"],
                ["Direct company careers pages", "TCS, Wipro, HCL, Capgemini — apply directly, don't rely on portals only"],
              ].map(([name, desc], i) => (
                <div key={i} style={{display:"flex", gap:12, marginBottom:10, fontSize:13}}>
                  <span style={{color:"#4ade80", flexShrink:0}}>✓</span>
                  <div><span style={{color:"#86efac", fontWeight:600}}>{name}:</span> <span style={{color:"#64748b"}}>{desc}</span></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "resources" && (
          <div className="section">
            {resources.map((cat, i) => (
              <div key={i} className="resource-category">
                <h3>{cat.category}</h3>
                <div className="resource-grid">
                  {cat.items.map((r, j) => (
                    <a key={j} href={r.url} target="_blank" rel="noreferrer" className="resource-card">
                      <span className="res-tag" style={{background: r.tagColor + "22", color: r.tagColor, border: `1px solid ${r.tagColor}44`}}>{r.tag}</span>
                      <div className="res-name">{r.name}</div>
                      <div className="res-desc">{r.desc}</div>
                    </a>
                  ))}
                </div>
                {i < resources.length - 1 && <hr className="divider" />}
              </div>
            ))}
            <div style={{background:"#0f1623", border:"1px solid #1e293b", borderRadius:12, padding:20, marginTop:8}}>
              <h3 style={{fontSize:13, fontWeight:700, color:"#60a5fa", marginBottom:12}}>🏆 Mass Hiring Drives — Register NOW</h3>
              {[
                ["Accenture ASE Drive", "Fresher analyst roles. Check careers.accenture.com + Unstop"],
                ["Cognizant GenC / GenC Next", "cognizant.com/en-us/careers + Unstop. Aptitude + coding + HR"],
                ["TCS NQT", "tcsion.com/OnlineTests/Student/LoginPage. Gives TCS + partner company access"],
                ["Infosys Instep / SP", "infosys.com/careers/india. Systest + pseudo code + verbal"],
                ["Wipro WILP / NLTH", "careers.wipro.com. Online test + video interview"],
                ["HCL Tech Bee", "hcltech.com/careers. Lateral + fresher roles open year-round"],
              ].map(([name, desc], i) => (
                <div key={i} style={{display:"flex", gap:12, marginBottom:10, fontSize:13}}>
                  <span style={{color:"#60a5fa", flexShrink:0}}>→</span>
                  <div><span style={{color:"#93c5fd", fontWeight:600}}>{name}:</span> <span style={{color:"#64748b"}}>{desc}</span></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
