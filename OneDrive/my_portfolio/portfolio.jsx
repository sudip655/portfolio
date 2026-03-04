import { useState, useEffect } from "react";

const NAV_ITEMS = [
  { id: "home",       label: "Home",       abbr: "HO" },
  { id: "about",      label: "About",      abbr: "AB" },
  { id: "education",  label: "Education",  abbr: "ED" },
  { id: "skills",     label: "Skills",     abbr: "SK" },
  { id: "projects",   label: "Projects",   abbr: "PR" },
  { id: "leadership", label: "Leadership", abbr: "LD" },
  { id: "journey",    label: "Learning",   abbr: "LJ" },
  { id: "content",    label: "Content",    abbr: "CC" },
  { id: "contact",    label: "Contact",    abbr: "CT" },
];

const ORDER = NAV_ITEMS.map(n => n.id);

const SKILLS = {
  Programming: [
    { name: "Python",       level: 60 },
    { name: "C / C++",      level: 65 },
    { name: "HTML / CSS",   level: 55 },
    { name: "JavaScript",   level: 40 },
    { name: "Bash / Shell", level: 45 },
  ],
  Cybersecurity: [
    { name: "Network Fundamentals",   level: 55 },
    { name: "Kali Linux",             level: 50 },
    { name: "OSINT",                  level: 48 },
    { name: "Ethical Hacking Basics", level: 45 },
  ],
  "Cloud / DevOps": [
    { name: "AWS Fundamentals", level: 30 },
    { name: "Docker Basics",    level: 28 },
    { name: "Git / GitHub",     level: 70 },
    { name: "Linux Admin",      level: 52 },
  ],
  "AI / ML": [
    { name: "Prompt Engineering", level: 85 },
    { name: "ML Concepts",        level: 38 },
    { name: "Data Analysis",      level: 35 },
    { name: "LLM Workflows",      level: 65 },
  ],
};

const PROJECTS = [
  {
    title: "Chrome Dino Modification",
    desc: "Custom modifications to the Chrome offline dinosaur game — altered physics, obstacles, and visual elements using browser dev tools and JS injection.",
    stack: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/sudip655",
  },
  {
    title: "Matrix Operations in C",
    desc: "Console-based matrix calculator implementing addition, subtraction, multiplication, transpose, and determinant computations from scratch.",
    stack: ["C", "Mathematics", "Algorithms"],
    github: "https://github.com/sudip655",
  },
  {
    title: "GitHub Learning Repository",
    desc: "Structured documentation of programming concepts, notes, and code snippets across multiple domains as a personal knowledge base.",
    stack: ["Markdown", "Git", "Documentation"],
    github: "https://github.com/sudip655",
  },
  {
    title: "Cybersecurity Notes",
    desc: "Curated study notes covering network security, common attack vectors, tools, and defensive strategies — built during hands-on learning.",
    stack: ["Security", "Networking", "Linux"],
    github: "https://github.com/sudip655",
  },
  {
    title: "AI Prompt Lab",
    desc: "A personal collection of engineered prompts for productivity, code generation, and creative tasks — tested across multiple LLM platforms.",
    stack: ["Prompt Engineering", "AI", "LLMs"],
    github: "https://github.com/sudip655",
  },
];

const ROADMAP = [
  { label: "Prompt Engineering",           status: "done",     note: "Advanced techniques — ongoing mastery" },
  { label: "Networking Fundamentals",       status: "active",   note: "OSI Model, TCP/IP, subnetting" },
  { label: "Kali Linux & Ethical Hacking",  status: "active",   note: "Tools, CTF practice, labs" },
  { label: "AWS Cloud Practitioner",        status: "upcoming", note: "Certification target: 2026" },
  { label: "Docker & Containerization",     status: "upcoming", note: "DevOps pipeline basics" },
  { label: "Machine Learning",              status: "upcoming", note: "Supervised learning, sklearn" },
  { label: "AI/ML Engineering",             status: "future",   note: "Deep learning, model deployment" },
];

/* ─────────────────────────────────────────
   SLIDE ANIMATION HOOK
   Manages exit → swap → enter transition
───────────────────────────────────────── */
function useSlide() {
  // phase: "visible" | "exiting" | "entering"
  const [phase,   setPhase]   = useState("visible");
  const [dir,     setDir]     = useState(1);   // 1 forward, -1 backward
  const [current, setCurrent] = useState("home");
  const [locked,  setLocked]  = useState(false);

  const go = (id) => {
    if (id === current || locked) return;
    const fromIdx = ORDER.indexOf(current);
    const toIdx   = ORDER.indexOf(id);
    const d       = toIdx > fromIdx ? 1 : -1;
    setDir(d);
    setLocked(true);
    setPhase("exiting");

    setTimeout(() => {
      setCurrent(id);
      setPhase("entering");
      // tiny rAF to let DOM paint the "entering" state before animating in
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setPhase("visible");
          setTimeout(() => setLocked(false), 450);
        });
      });
    }, 280);
  };

  const style = () => {
    if (phase === "visible")  return { opacity: 1,   transform: "translateX(0px)",          transition: "opacity 0.42s cubic-bezier(.25,.8,.25,1), transform 0.42s cubic-bezier(.25,.8,.25,1)" };
    if (phase === "exiting")  return { opacity: 0,   transform: `translateX(${dir * -38}px)`,transition: "opacity 0.26s cubic-bezier(.4,0,1,1), transform 0.26s cubic-bezier(.4,0,1,1)" };
    if (phase === "entering") return { opacity: 0,   transform: `translateX(${dir * 38}px)`, transition: "none" };
    return {};
  };

  return { current, go, style };
}

/* ─────────────────────────────────────────
   ROOT
───────────────────────────────────────── */
export default function Portfolio() {
  const { current, go, style } = useSlide();

  return (
    <div style={{ minHeight: "100vh", background: "#f6f8fb", color: "#0f172a", fontFamily: "'DM Sans', sans-serif", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=DM+Mono:wght@400;500&family=Syne:wght@600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 3px; }
        a { color: inherit; text-decoration: none; }
        ::selection { background: #92400e22; }

        .nav-btn { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 8px; margin-bottom: 2px; cursor: pointer; transition: background 0.16s, color 0.16s; border-left: 2px solid transparent; color: #64748b; }
        .nav-btn:hover { background: #fdf6f0; color: #334155; }
        .nav-btn.active { background: #fdf6f0; color: #92400e; border-left-color: #92400e; font-weight: 600; }

        .sp-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; transition: border-color 0.2s, box-shadow 0.2s; }
        .sp-card:hover { border-color: #e8c9a0; box-shadow: 0 3px 18px #92400e10; }

        .proj-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 22px; transition: border-color 0.22s, box-shadow 0.22s, transform 0.22s; }
        .proj-card:hover { border-color: #b45309; box-shadow: 0 6px 28px #92400e15; transform: translateY(-3px); }

        .btn-primary { background: #92400e; color: #fff; border: none; border-radius: 7px; padding: 10px 22px; font-size: 13px; font-weight: 600; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: background 0.18s, transform 0.18s; }
        .btn-primary:hover { background: #78350f; transform: translateY(-1px); }

        .btn-outline { background: #fff; color: #475569; border: 1px solid #e2e8f0; border-radius: 7px; padding: 10px 22px; font-size: 13px; font-weight: 500; cursor: pointer; font-family: 'DM Sans', sans-serif; transition: background 0.18s, border-color 0.18s; }
        .btn-outline:hover { background: #f8fafc; border-color: #cbd5e1; }

        .input-f { width: 100%; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 7px; padding: 10px 14px; color: #0f172a; font-size: 13px; font-family: 'DM Sans', sans-serif; transition: border-color 0.18s, box-shadow 0.18s, background 0.18s; outline: none; }
        .input-f:focus { border-color: #92400e; box-shadow: 0 0 0 3px #92400e25; background: #fff; }
        .input-f::placeholder { color: #94a3b8; }

        .lnk-row { display: flex; align-items: center; justify-content: space-between; padding: 11px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 7px; transition: all 0.18s; }
        .lnk-row:hover { background: #fdf6f0; border-color: #e8c9a0; }

        .tag-chip { background: #f1f5f9; color: #475569; border: 1px solid #e2e8f0; border-radius: 4px; padding: 3px 10px; font-size: 11px; font-family: 'DM Mono', monospace; display: inline-block; }

        @media (max-width: 780px) {
          .sidebar   { display: none !important; }
          .btm-nav   { display: flex !important; }
          .main-wrap { margin-left: 0 !important; max-width: 100vw !important; padding: 24px 14px 90px !important; }
        }
      `}</style>

      {/* ═══════════ SIDEBAR ═══════════ */}
      <aside className="sidebar" style={{
        width: 232, minHeight: "100vh",
        background: "#ffffff",
        borderRight: "1px solid #e2e8f0",
        display: "flex", flexDirection: "column",
        position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 100,
      }}>
        {/* Brand */}
        <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid #f1f5f9" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 9,
              background: "linear-gradient(135deg, #92400e 0%, #b45309 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 800, color: "#fff",
              fontFamily: "'Syne', sans-serif", flexShrink: 0,
              boxShadow: "0 2px 10px #92400e28",
            }}>SP</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", fontFamily: "'Syne', sans-serif", lineHeight: 1.25 }}>Sudip Pandey</div>
              <div style={{ fontSize: 10.5, color: "#94a3b8", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>CSIT · 2025 Batch</div>
            </div>
          </div>
        </div>

        {/* Online badge */}
        <div style={{
          margin: "14px 14px 4px",
          background: "#fdf6f0", border: "1px solid #e8c9a0",
          borderRadius: 7, padding: "7px 12px",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: "50%",
            background: "#b45309", boxShadow: "0 0 6px #b4530988",
            display: "inline-block", flexShrink: 0,
          }} />
          <span style={{ fontSize: 11, color: "#92400e", fontFamily: "'DM Mono', monospace" }}>Open to opportunities</span>
        </div>

        {/* Nav */}
        <nav style={{ padding: "10px 10px 10px", flex: 1, overflowY: "auto" }}>
          <div style={{ fontSize: 10, color: "#94a3b8", padding: "4px 10px 10px", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>Menu</div>
          {NAV_ITEMS.map(item => (
            <div
              key={item.id}
              className={`nav-btn${current === item.id ? " active" : ""}`}
              onClick={() => go(item.id)}
            >
              <span style={{
                width: 24, height: 24, borderRadius: 6,
                background: current === item.id ? "#92400e" : "#f1f5f9",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, fontWeight: 700,
                color: current === item.id ? "#fff" : "#94a3b8",
                fontFamily: "'Syne', sans-serif", flexShrink: 0,
                transition: "background 0.18s, color 0.18s",
              }}>{item.abbr}</span>
              <span style={{ fontSize: 13, fontWeight: current === item.id ? 600 : 400 }}>{item.label}</span>
            </div>
          ))}
        </nav>

        <div style={{ padding: "14px 20px", borderTop: "1px solid #f1f5f9" }}>
          <div style={{ fontSize: 10.5, color: "#cbd5e1", fontFamily: "'DM Mono', monospace", lineHeight: 1.7 }}>
            Butwal, Nepal<br />Tribhuvan University
          </div>
        </div>
      </aside>

      {/* ═══════════ MAIN ═══════════ */}
      <main className="main-wrap" style={{
        marginLeft: 232, flex: 1,
        padding: "40px 44px",
        maxWidth: "calc(100vw - 232px)",
        minHeight: "100vh",
        overflow: "hidden",
      }}>
        <div style={style()}>
          {current === "home"       && <HomeSection go={go} />}
          {current === "about"      && <AboutSection />}
          {current === "education"  && <EducationSection />}
          {current === "skills"     && <SkillsSection />}
          {current === "projects"   && <ProjectsSection />}
          {current === "leadership" && <LeadershipSection />}
          {current === "journey"    && <JourneySection />}
          {current === "content"    && <ContentSection />}
          {current === "contact"    && <ContactSection />}
        </div>
      </main>

      {/* ═══════════ MOBILE BOTTOM NAV ═══════════ */}
      <nav className="btm-nav" style={{
        display: "none",
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "#fff", borderTop: "1px solid #e2e8f0",
        zIndex: 200, padding: "6px 0 4px", overflowX: "auto",
      }}>
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => go(item.id)} style={{
            flex: 1, minWidth: 52, background: "none", border: "none",
            color: current === item.id ? "#92400e" : "#94a3b8",
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 3, padding: "4px 2px", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: current === item.id ? 600 : 400,
          }}>
            <span style={{
              width: 22, height: 22, borderRadius: 5,
              background: current === item.id ? "#92400e" : "#f1f5f9",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 8, fontWeight: 700,
              color: current === item.id ? "#fff" : "#94a3b8",
              fontFamily: "'Syne', sans-serif",
            }}>{item.abbr}</span>
            <span style={{ fontSize: 9 }}>{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

/* ════════════════════════════════════════
   HELPERS
════════════════════════════════════════ */
function PageHeader({ crumb, title, subtitle }) {
  return (
    <div style={{ marginBottom: 30 }}>
      <span style={{ fontSize: 11, color: "#b45309", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase" }}>{crumb}</span>
      <h1 style={{ fontSize: 25, fontWeight: 800, color: "#92400e", fontFamily: "'Syne', sans-serif", marginTop: 6, lineHeight: 1.2 }}>{title}</h1>
      <div style={{ width: 36, height: 2, background: "#92400e", borderRadius: 2, marginTop: 8, opacity: 0.35 }} />
      {subtitle && <p style={{ marginTop: 10, color: "#64748b", fontSize: 14, lineHeight: 1.75, maxWidth: 540 }}>{subtitle}</p>}
    </div>
  );
}

function Label({ children }) {
  return <div style={{ fontSize: 11, color: "#78716c", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>{children}</div>;
}

function Card({ children, style = {} }) {
  return <div className="sp-card" style={{ padding: 22, ...style }}>{children}</div>;
}

function SkillBar({ name, level, delay = 0 }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(level), 200 + delay);
    return () => clearTimeout(t);
  }, [level, delay]);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: "#475569", fontFamily: "'DM Mono', monospace" }}>{name}</span>
        <span style={{ fontSize: 12, color: "#92400e", fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>{level}%</span>
      </div>
      <div style={{ height: 5, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
        <div style={{
          height: "100%", width: `${w}%`,
          background: "linear-gradient(90deg, #92400e, #b45309)",
          borderRadius: 4, transition: "width 1.1s cubic-bezier(0.4,0,0.2,1)",
        }} />
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    done:     { color: "#78350f", bg: "#fdf6f0", border: "#e8c9a0", dot: "#92400e", label: "Done"     },
    active:   { color: "#92400e", bg: "#fdf6f0", border: "#e8c9a0", dot: "#b45309", label: "Active"   },
    upcoming: { color: "#92400e", bg: "#fffbeb", border: "#fde68a", dot: "#d97706", label: "Upcoming" },
    future:   { color: "#64748b", bg: "#f8fafc", border: "#e2e8f0", dot: "#cbd5e1", label: "Future"   },
  };
  const s = map[status] || map.future;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      fontSize: 11, color: s.color, background: s.bg, border: `1px solid ${s.border}`,
      borderRadius: 5, padding: "3px 10px",
      fontFamily: "'DM Mono', monospace", letterSpacing: "0.05em", whiteSpace: "nowrap",
    }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, display: "inline-block", boxShadow: status === "active" ? `0 0 6px ${s.dot}` : "none" }} />
      {s.label}
    </span>
  );
}

/* ════════════════════════════════════════
   HOME
════════════════════════════════════════ */
function HomeSection({ go }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 38, paddingBottom: 16, borderBottom: "1px solid #f1f5f9" }}>
        <span style={{ fontSize: 11, color: "#cbd5e1", fontFamily: "'DM Mono', monospace" }}>dashboard / overview</span>
        <span style={{ fontSize: 11, color: "#cbd5e1", fontFamily: "'DM Mono', monospace" }}>Butwal Multiple Campus · TU · 2025</span>
      </div>

      <div style={{ maxWidth: 640, marginBottom: 46 }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          background: "#fdf6f0", border: "1px solid #e8c9a0",
          borderRadius: 5, padding: "4px 12px", marginBottom: 20,
          fontSize: 11, color: "#92400e", fontFamily: "'DM Mono', monospace",
        }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#b45309", display: "inline-block" }} />
          CSIT · Batch 2025 · Tribhuvan University
        </div>

        <h1 style={{ fontSize: 44, fontWeight: 800, fontFamily: "'Syne', sans-serif", color: "#92400e", lineHeight: 1.1, marginBottom: 16 }}>
          Hi, I'm{" "}
          <span style={{ background: "linear-gradient(125deg, #92400e, #b45309)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Sudip Pandey
          </span>
        </h1>

        <p style={{ fontSize: 15, color: "#334155", lineHeight: 1.5, marginBottom: 10, fontWeight: 500 }}>
          CSIT Student · Cybersecurity & AI/ML Enthusiast · Prompt Engineer
        </p>
        <p style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.8 }}>
          Building a strong foundation in cloud infrastructure, security systems, and AI workflows from Butwal, Nepal. Active in the local tech community and growing as a content creator who blends tech with genuine storytelling.
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 28, flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => go("projects")}>View Projects</button>
          <button className="btn-outline" onClick={() => go("contact")}>Contact</button>
          <a href="mailto:csitfirstsem36@gmail.com" style={{
            display: "inline-block", padding: "10px 22px", fontSize: 13, fontWeight: 500,
            background: "#fff", color: "#475569", border: "1px solid #e2e8f0", borderRadius: 7,
            transition: "background 0.18s",
          }} className="btn-outline">Download Resume</a>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(148px, 1fr))", gap: 14, marginBottom: 34 }}>
        {[
          { value: "4+",  label: "Focus Areas",  sub: "Cyber · AI · Cloud · Dev" },
          { value: "5+",  label: "Projects",      sub: "Built & Documented"       },
          { value: "85%", label: "Prompt Score",  sub: "Engineering Level"        },
          { value: "2",   label: "Communities",   sub: "Tech Groups Active"       },
        ].map(s => (
          <Card key={s.label} style={{ padding: 18 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#92400e", fontFamily: "'Syne', sans-serif" }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#334155", fontWeight: 600, marginTop: 4 }}>{s.label}</div>
            <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>{s.sub}</div>
          </Card>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {[
          { label: "LinkedIn", href: "https://linkedin.com/in/sudip-pandey-6394a5396" },
          { label: "GitHub",   href: "https://github.com/sudip655" },
          { label: "Email",    href: "mailto:csitfirstsem36@gmail.com" },
        ].map(l => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="lnk-row" style={{ padding: "7px 16px", borderRadius: 6, fontSize: 12, color: "#64748b", fontFamily: "'DM Mono', monospace" }}>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   ABOUT
════════════════════════════════════════ */
function AboutSection() {
  return (
    <div>
      <PageHeader crumb="profile / about" title="About Me" />
      <Card style={{ marginBottom: 16 }}>
        <Label>Professional Summary</Label>
        <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.85, marginTop: 10 }}>
          I'm a first-year CSIT student at Butwal Multiple Campus, Tribhuvan University — I began my journey in 2025. My focus is cybersecurity, AI, cloud infrastructure, and prompt engineering. I prefer building understanding from first principles rather than surface-level familiarity. Beyond academics, I'm active in Butwal's tech community and growing as a content creator who blends technical curiosity with genuine, engaging storytelling.
        </p>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 16 }}>
        {[
          { area: "Cybersecurity",   desc: "Network defense, ethical hacking basics, OSINT, and security fundamentals." },
          { area: "AI / ML",         desc: "Prompt engineering, LLM workflows, ML concepts, and data-driven thinking." },
          { area: "Cloud Computing", desc: "AWS fundamentals, containerization, and scalable deployment basics." },
          { area: "Networking",      desc: "OSI model, TCP/IP stack, subnetting, and protocol analysis." },
        ].map(i => (
          <Card key={i.area} style={{ padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#92400e", marginBottom: 8, fontFamily: "'Syne', sans-serif" }}>{i.area}</div>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>{i.desc}</p>
          </Card>
        ))}
      </div>

      <Card>
        <Label>Mission & Vision</Label>
        <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.85, marginTop: 10 }}>
          Long-term, I'm building toward becoming a cloud security engineer — someone who understands both offensive and defensive layers of modern infrastructure. I also want to create a content presence that makes complex technical topics genuinely accessible for students across Nepal, and eventually contribute to open-source security tooling.
        </p>
      </Card>
    </div>
  );
}

/* ════════════════════════════════════════
   EDUCATION
════════════════════════════════════════ */
function EducationSection() {
  return (
    <div>
      <PageHeader crumb="profile / education" title="Education" />
      <div style={{ position: "relative", paddingLeft: 32 }}>
        <div style={{ position: "absolute", left: 6, top: 18, bottom: 18, width: 1, background: "linear-gradient(180deg, #92400e 0%, #e2e8f0 100%)" }} />
        {[
          {
            degree: "Bachelor of Science in CSIT",
            institution: "Butwal Multiple Campus",
            university: "Tribhuvan University",
            period: "2025 — Present",
            note: "Computer Science & Information Technology · Butwal, Rupandehi",
            active: true,
          },
          {
            degree: "+2 Science (PCM + CS)",
            institution: "Deep Boarding High School",
            university: "NEB",
            period: "2023 — 2025",
            note: "Physics · Chemistry · Mathematics · Computer Science",
            active: false,
          },
        ].map((edu, i) => (
          <div key={i} style={{ display: "flex", gap: 20, marginBottom: 22, alignItems: "flex-start" }}>
            <div style={{
              width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
              background: edu.active ? "#92400e" : "#cbd5e1",
              border: `2px solid ${edu.active ? "#e8c9a0" : "#e2e8f0"}`,
              boxShadow: edu.active ? "0 0 10px #92400e40" : "none",
              marginTop: 22, marginLeft: -38,
              position: "relative", zIndex: 1,
            }} />
            <Card style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", fontFamily: "'Syne', sans-serif" }}>{edu.degree}</div>
                  <div style={{ fontSize: 13, color: "#92400e", marginTop: 4, fontWeight: 500 }}>{edu.institution}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>{edu.university}</div>
                  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 10, fontFamily: "'DM Mono', monospace" }}>{edu.note}</div>
                </div>
                <span style={{
                  fontSize: 11, borderRadius: 5, padding: "3px 10px",
                  fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap",
                  color: edu.active ? "#92400e" : "#64748b",
                  background: edu.active ? "#fdf6f0" : "#f8fafc",
                  border: `1px solid ${edu.active ? "#e8c9a0" : "#e2e8f0"}`,
                }}>{edu.period}</span>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   SKILLS
════════════════════════════════════════ */
function SkillsSection() {
  return (
    <div>
      <PageHeader crumb="profile / skills" title="Technical Skills" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16, marginBottom: 16 }}>
        {Object.entries(SKILLS).map(([cat, items], ci) => (
          <Card key={cat}>
            <Label>{cat}</Label>
            <div style={{ marginTop: 16 }}>
              {items.map((s, i) => <SkillBar key={s.name} name={s.name} level={s.level} delay={ci * 80 + i * 90} />)}
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <Label>Tools & Environment</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>
          {["VS Code","Git","GitHub","Linux","Kali Linux","Wireshark","VirtualBox","Postman","Notion","Figma"].map(t => (
            <span key={t} className="tag-chip">{t}</span>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ════════════════════════════════════════
   PROJECTS
════════════════════════════════════════ */
function ProjectsSection() {
  return (
    <div>
      <PageHeader crumb="profile / projects" title="Projects" subtitle="Academic, personal, and exploratory builds." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16 }}>
        {PROJECTS.map(p => (
          <div key={p.title} className="proj-card">
            <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", fontFamily: "'Syne', sans-serif", marginBottom: 10 }}>{p.title}</div>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.75, marginBottom: 14 }}>{p.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
              {p.stack.map(t => <span key={t} className="tag-chip">{t}</span>)}
            </div>
            <a href={p.github} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#92400e", fontFamily: "'DM Mono', monospace", borderBottom: "1px solid #e8c9a0", paddingBottom: 1 }}>
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   LEADERSHIP
════════════════════════════════════════ */
function LeadershipSection() {
  return (
    <div>
      <PageHeader crumb="profile / leadership" title="Leadership & Activities" />
      <div style={{ display: "grid", gap: 16 }}>
        {[
          {
            role: "Organizing Member", org: "Lumbini Tech Month",
            period: "Magh 1 — Falgun 2", pColor: "#92400e", pBg: "#fffbeb", pBorder: "#fde68a",
            desc: "Served as an organizing member for Lumbini Tech Month — a regional multi-week tech event. Responsible for coordinating logistics, session schedules, speaker engagement, and participant experience.",
          },
          {
            role: "General Member", org: "Code for Change, Rupandehi",
            period: "Active", pColor: "#92400e", pBg: "#fdf6f0", pBorder: "#e8c9a0",
            desc: "Active member of Code for Change — a student-led tech community in Rupandehi. Focused on collaborative learning, open-source contributions, and community-driven development.",
          },
        ].map(l => (
          <Card key={l.role + l.org}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", fontFamily: "'Syne', sans-serif", marginBottom: 3 }}>{l.role}</div>
                <div style={{ fontSize: 13, color: "#92400e", fontWeight: 500, marginBottom: 12 }}>{l.org}</div>
                <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.75, maxWidth: 500 }}>{l.desc}</p>
              </div>
              <span style={{
                fontSize: 11, color: l.pColor, background: l.pBg, border: `1px solid ${l.pBorder}`,
                borderRadius: 5, padding: "3px 12px", fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap", height: "fit-content",
              }}>{l.period}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   LEARNING JOURNEY
════════════════════════════════════════ */
function JourneySection() {
  return (
    <div>
      <PageHeader crumb="profile / learning" title="Learning Journey" subtitle="An honest, ongoing roadmap of technical exploration." />
      <div style={{ display: "grid", gap: 10, marginBottom: 22 }}>
        {ROADMAP.map((item, i) => (
          <div key={item.label} className="sp-card" style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 20px" }}>
            <div style={{
              width: 30, height: 30, borderRadius: 7,
              background: "#f8fafc", border: "1px solid #e2e8f0",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, color: "#94a3b8", fontFamily: "'DM Mono', monospace", flexShrink: 0,
            }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a", marginBottom: 2 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>{item.note}</div>
            </div>
            <StatusPill status={item.status} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
        {[["done","Completed","#92400e"],["active","In Progress","#b45309"],["upcoming","Planned","#d97706"],["future","Future","#cbd5e1"]].map(([s,l,c]) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: c, display: "inline-block" }} />
            <span style={{ fontSize: 12, color: "#64748b" }}>{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   CONTENT
════════════════════════════════════════ */
function ContentSection() {
  return (
    <div>
      <PageHeader crumb="profile / content" title="Content Creation" />
      <Card style={{ marginBottom: 16 }}>
        <Label>Approach</Label>
        <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.85, marginTop: 10 }}>
          Content creation is an extension of how I think about technology — finding angles that are honest, a little unexpected, and genuinely interesting. I produce short-form content that blends everyday relatable moments with tech culture. The goal isn't virality; it's consistency, craft, and building something that actually resonates with people who love tech.
        </p>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 16 }}>
        {[
          { title: "Format",  body: "Short-form video with clear structure — every piece has a setup, tension, and payoff." },
          { title: "Style",   body: "Dry humor, observational, occasionally absurd. Casual tone, intentional production thinking." },
          { title: "Topics",  body: "Student life in tech, CSIT culture, programming moments, AI observations, Nepali tech community." },
          { title: "Vision",  body: "An audience that respects both technical depth and the creative layer — eventually bridging both." },
        ].map(c => (
          <Card key={c.title} style={{ padding: 18 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#92400e", marginBottom: 8, fontFamily: "'Syne', sans-serif" }}>{c.title}</div>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.75 }}>{c.body}</p>
          </Card>
        ))}
      </div>

      <Card>
        <Label>Current Status</Label>
        <div style={{ display: "flex", gap: 28, flexWrap: "wrap", marginTop: 14 }}>
          {[["Stage","Growing"],["Niche","Tech + Humor"],["Base","Butwal, Nepal"],["Goal","Consistent output"]].map(([l,v]) => (
            <div key={l}>
              <div style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>{l}</div>
              <div style={{ fontSize: 14, color: "#334155", fontWeight: 600, marginTop: 3 }}>{v}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ════════════════════════════════════════
   CONTACT
════════════════════════════════════════ */
function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHeader crumb="profile / contact" title="Get In Touch" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <Label>Send a Message</Label>
          {sent ? (
            <div style={{ padding: "28px 0", textAlign: "center" }}>
              <div style={{ fontSize: 28, color: "#92400e", marginBottom: 10 }}>✓</div>
              <div style={{ fontSize: 14, color: "#475569" }}>Message received. I'll get back to you shortly.</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
              <div>
                <label style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6, textTransform: "uppercase" }}>Name</label>
                <input className="input-f" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6, textTransform: "uppercase" }}>Email</label>
                <input className="input-f" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
              </div>
              <div>
                <label style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6, textTransform: "uppercase" }}>Message</label>
                <textarea className="input-f" rows={4} style={{ resize: "vertical" }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Your message..." />
              </div>
              <button className="btn-primary" onClick={() => { if (form.name && form.email && form.message) setSent(true); }} style={{ alignSelf: "flex-start" }}>
                Send Message
              </button>
            </div>
          )}
        </Card>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Card>
            <Label>Direct Contact</Label>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
              {[
                { label: "LinkedIn", value: "sudip-pandey-6394a5396", href: "https://linkedin.com/in/sudip-pandey-6394a5396" },
                { label: "GitHub",   value: "sudip655",               href: "https://github.com/sudip655" },
                { label: "Email",    value: "csitfirstsem36@gmail.com",href: "mailto:csitfirstsem36@gmail.com" },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="lnk-row">
                  <span style={{ fontSize: 11, color: "#94a3b8", fontFamily: "'DM Mono', monospace" }}>{l.label}</span>
                  <span style={{ fontSize: 12, color: "#475569", fontFamily: "'DM Mono', monospace" }}>{l.value}</span>
                </a>
              ))}
            </div>
          </Card>

          <Card>
            <Label>Location</Label>
            <div style={{ marginTop: 12 }}>
              <div style={{ fontSize: 14, color: "#334155", fontWeight: 600 }}>Butwal, Rupandehi</div>
              <div style={{ fontSize: 13, color: "#94a3b8", marginTop: 3 }}>Lumbini Province, Nepal</div>
              <div style={{
                marginTop: 14, padding: "8px 12px",
                background: "#fdf6f0", border: "1px solid #e8c9a0",
                borderRadius: 5, fontSize: 11, color: "#92400e",
                fontFamily: "'DM Mono', monospace",
              }}>Open to remote collaborations</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
