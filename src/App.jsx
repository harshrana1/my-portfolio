import { useState, useEffect, useRef, useCallback } from "react";

/* ── DATA ───────────────────────────────────────────── */
const NAV_LINKS = ["About", "Skills", "Experience", "Projects", "Contact"];

const SKILLS = {
  "AI / ML": [
    { name: "Python", pct: 95 },
    { name: "TensorFlow / Keras", pct: 85 },
    { name: "PyTorch", pct: 80 },
    { name: "NLP / LSTM", pct: 82 },
    { name: "Scikit-learn", pct: 88 },
    { name: "Pandas / NumPy", pct: 90 },
  ],
  "Web Dev": [
    { name: "React.js", pct: 80 },
    { name: "Node.js / Express", pct: 78 },
    { name: "MongoDB", pct: 75 },
    { name: "RESTful APIs", pct: 85 },
    { name: "HTML5 / CSS3", pct: 88 },
    { name: "JavaScript ES6+", pct: 82 },
  ],
};

const TOOLS = [
  "Git / GitHub","Docker","VS Code","Jupyter Notebook","Postman",
  "Redux","Matplotlib","Deep Learning","TF-IDF Vectorization",
  "Feature Engineering","Model Optimization","Agile / Scrum",
];

const PROJECTS = [
  {
    num: "01",
    cat: "NLP · Deep Learning · ML",
    title: "Fake News Detection System",
    date: "Jan 2025 – Apr 2025",
    desc: "End-to-end NLP pipeline to detect fake news articles with high classification accuracy, combining LSTM with ensemble ML methods.",
    points: [
      "Designed complete NLP pipeline in Python for fake news classification",
      "Implemented LSTM + ML models with hyperparameter optimisation",
      "TF-IDF vectorisation, feature extraction, and cross-validation evaluation",
      "Significant accuracy boost through ensemble methods & iterative tuning",
    ],
    tags: ["Python","LSTM","NLP","TF-IDF","Scikit-learn","Ensemble ML"],
  },
  {
    num: "02",
    cat: "AI · NLP · Deep Learning",
    title: "AI Chatbot (NLP + DL)",
    date: "May 2025 – Sep 2025",
    desc: "AI-powered conversational chatbot with intent classification and natural response generation using TensorFlow and PyTorch.",
    points: [
      "Built intent classification & response generation pipeline end-to-end",
      "Fine-tuned TensorFlow / PyTorch models on domain-specific data",
      "Optimised text preprocessing & tokenisation pipeline",
      "Reduced inference latency by 30% through pipeline optimisation",
    ],
    tags: ["Python","TensorFlow","PyTorch","NLP","Intent Classification"],
  },
];

const CERTS = [
  { icon: "☁", name: "Google Cloud Computing Fundamentals", by: "Google Cloud · Certified" },
  { icon: "🔐", name: "Ethical Hacking Certificate", by: "Skillup by Simplilearn · Nov–Dec 2022" },
];

const EDU = [
  { deg: "B.Tech — Computer Science & Technology", school: "Institute of Technology Gopeshwar", meta: "2020 – 2024 · CGPA 7.0 / 10" },
  { deg: "Intermediate (Class XII)", school: "SGRR Public School", meta: "2018 – 2019 · 61.5%" },
  { deg: "High School (Class X)", school: "Bal Vidya Mandir School", meta: "2016 – 2017 · 79.3%" },
];

const ROLES = ["Python Developer","AI / ML Engineer","NLP Specialist","MERN Stack Developer","Deep Learning Enthusiast"];

/* ── HOOKS ──────────────────────────────────────────── */
function useTypewriter(words, speed = 90, pause = 1800) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) { setTimeout(() => setDeleting(true), pause); return; }
        setCharIdx(c => c + 1);
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 < 0) { setDeleting(false); setWordIdx(i => (i + 1) % words.length); setCharIdx(0); return; }
        setCharIdx(c => c - 1);
      }
    }, deleting ? 50 : speed);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return text;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* ── TINY COMPONENTS ────────────────────────────────── */
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
    }}>{children}</div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, fontFamily:"'Space Mono',monospace", fontSize:11, letterSpacing:"0.2em", color:"#00ff9d", textTransform:"uppercase", marginBottom:16 }}>
      <span style={{ width:24, height:1, background:"#00ff9d", display:"inline-block", flexShrink:0 }} />
      {children}
    </div>
  );
}

function SkillBar({ name, pct, delay = 0 }) {
  const [ref, visible] = useInView(0.3);
  return (
    <div ref={ref} style={{ marginBottom:18 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
        <span style={{ fontSize:14, fontWeight:500, color:"#e8eaf6" }}>{name}</span>
        <span style={{ fontFamily:"'Space Mono',monospace", fontSize:12, color:"#00ff9d" }}>{pct}%</span>
      </div>
      <div style={{ height:3, background:"#0c1120", position:"relative", overflow:"hidden" }}>
        <div style={{
          height:"100%", background:"linear-gradient(90deg,#00ff9d,#4da6ff)",
          width: visible ? `${pct}%` : "0%",
          transition: `width 1.3s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
          position:"relative",
        }}>
          <div style={{ position:"absolute", right:0, top:-2, width:7, height:7, background:"#00ff9d", borderRadius:"50%" }} />
        </div>
      </div>
    </div>
  );
}

/* ── CANVAS NEURAL NET ──────────────────────────────── */
function NeuralCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let nodes = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    function init() {
      nodes = Array.from({ length: 70 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.8,
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;
      });
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(0,255,157,${0.22 * (1 - d / 130)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,255,157,0.55)";
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    }
    resize(); init(); draw();
    window.addEventListener("resize", () => { resize(); init(); });
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas ref={canvasRef} style={{ position:"fixed", inset:0, width:"100%", height:"100%", zIndex:0, opacity:0.35, pointerEvents:"none" }} />
  );
}

/* ── SECTIONS ───────────────────────────────────────── */
function Hero({ role }) {
  return (
    <section id="hero" style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"120px 64px 80px", position:"relative", zIndex:1 }}>
      <div style={{ maxWidth:900 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, fontFamily:"'Space Mono',monospace", fontSize:13, color:"#00ff9d", letterSpacing:"0.18em", marginBottom:28 }}>
          <span style={{ width:40, height:1, background:"#00ff9d", display:"inline-block" }} />
          Python Developer · AI / ML Engineer
        </div>

        <h1 style={{ fontSize:"clamp(58px,9vw,114px)", fontWeight:800, lineHeight:0.88, letterSpacing:"-3px", marginBottom:24 }}>
          <div style={{ color:"#e8eaf6" }}>Harsh</div>
          <div style={{ color:"#00ff9d" }}>Rana</div>
        </h1>

        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:"clamp(13px,1.4vw,17px)", color:"#7b8db5", marginBottom:36, display:"flex", alignItems:"center", gap:10, flexWrap:"wrap", minHeight:26 }}>
          <span>{role}</span>
          <span style={{ display:"inline-block", width:6, height:6, background:"#00ff9d", borderRadius:"50%", animation:"blink 1s step-end infinite" }} />
          <span style={{ color:"#3d4d6e" }}>·</span>
          <span>Delhi, India</span>
        </div>

        <p style={{ maxWidth:540, fontSize:17, fontWeight:300, color:"#7b8db5", lineHeight:1.85, marginBottom:48 }}>
          Hands-on experience building AI/ML systems, NLP pipelines, and full-stack web apps. I turn complex data problems into elegant, scalable solutions.
        </p>

        <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
          <a href="#projects" style={btnGreenStyle}>View Projects ↓</a>
          <a href="mailto:harshrama2912000@gmail.com" style={btnOutlineStyle}>Get In Touch →</a>
        </div>
      </div>

      {/* floating stats */}
      <div style={{ position:"absolute", right:64, top:"50%", transform:"translateY(-50%)", display:"flex", flexDirection:"column", gap:16 }}>
        {[["2+","Projects"],["2","Certs"]].map(([n,l]) => (
          <div key={l} style={{ border:"1px solid rgba(100,160,255,0.12)", padding:"18px 22px", background:"rgba(12,17,32,0.8)", backdropFilter:"blur(12px)", textAlign:"right" }}>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:28, fontWeight:700, color:"#00ff9d" }}>{n}</div>
            <div style={{ fontSize:12, color:"#3d4d6e", marginTop:4, letterSpacing:"0.06em" }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ background:"#070b14", padding:"100px 64px", position:"relative", zIndex:1 }}>
      <Reveal><SectionLabel>About Me</SectionLabel></Reveal>
      <Reveal delay={80}><h2 style={h2Style}>The Person<br />Behind the Code</h2></Reveal>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, marginTop:56, alignItems:"start" }}>
        <div>
          {[
            <>I'm <strong style={{ color:"#e8eaf6" }}>Harsh Rana</strong>, a Python Developer and AI/ML Engineer based in <strong style={{ color:"#e8eaf6" }}>Delhi, India</strong>. I graduated with a B.Tech in Computer Science from <strong style={{ color:"#e8eaf6" }}>Institute of Technology Gopeshwar</strong>.</>,
            <>My work spans both ends of the stack — from training deep learning models with <strong style={{ color:"#e8eaf6" }}>TensorFlow & PyTorch</strong> to building full-stack apps with the <strong style={{ color:"#e8eaf6" }}>MERN stack</strong>.</>,
            <>I've built NLP pipelines, LSTM classifiers, AI chatbots, and REST APIs — always focused on real-world impact and clean, maintainable code.</>,
          ].map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <p style={{ color:"#7b8db5", fontSize:15, lineHeight:1.9, marginBottom:18 }}>{p}</p>
            </Reveal>
          ))}

          <Reveal delay={350}>
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginTop:28 }}>
              {[
                ["✉","harshrama2912000@gmail.com","mailto:harshrama2912000@gmail.com"],
                ["📞","+91 70780 73380","tel:+917078073380"],
                ["📍","Delhi, India",null],
                ["in","LinkedIn Profile","#"],
              ].map(([icon, val, href]) => (
                <div key={val} style={{ display:"flex", alignItems:"center", gap:14, fontFamily:"'Space Mono',monospace", fontSize:13, color:"#7b8db5" }}>
                  <div style={{ width:32, height:32, border:"1px solid rgba(100,160,255,0.12)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>{icon}</div>
                  {href ? <a href={href} style={{ color:"#7b8db5", textDecoration:"none" }}>{val}</a> : <span>{val}</span>}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div>
          <Reveal>
            <div style={{ display:"flex", flexDirection:"column", gap:14, marginBottom:36 }}>
              {CERTS.map(c => (
                <div key={c.name} style={{ border:"1px solid rgba(100,160,255,0.1)", padding:"18px 22px", background:"#0f1628", display:"flex", alignItems:"center", gap:16, transition:"border-color 0.3s" }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor="rgba(0,255,157,0.35)"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(100,160,255,0.1)"}>
                  <div style={{ width:40, height:40, background:"rgba(0,255,157,0.08)", border:"1px solid rgba(0,255,157,0.2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:14, marginBottom:4 }}>{c.name}</div>
                    <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color:"#7b8db5" }}>{c.by}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionLabel>Education</SectionLabel>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {EDU.map(e => (
                <div key={e.deg} style={{ borderLeft:"2px solid #00ff9d", paddingLeft:18, background:"#0f1628", padding:"16px 20px", borderRadius:2 }}>
                  <div style={{ fontWeight:600, fontSize:14 }}>{e.deg}</div>
                  <div style={{ fontSize:13, color:"#7b8db5", marginTop:4 }}>{e.school}</div>
                  <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color:"#00ff9d", marginTop:8 }}>{e.meta}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ background:"#03040a", padding:"100px 64px", position:"relative", zIndex:1 }}>
      <Reveal><SectionLabel>Technical Expertise</SectionLabel></Reveal>
      <Reveal delay={80}><h2 style={h2Style}>Skills &amp;<br />Technologies</h2></Reveal>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:56, marginTop:60 }}>
        {Object.entries(SKILLS).map(([group, items], gi) => (
          <Reveal key={group} delay={gi * 120}>
            <div style={{ fontFamily:"'Space Mono',monospace", fontSize:12, letterSpacing:"0.12em", color:"#4da6ff", textTransform:"uppercase", marginBottom:24, paddingBottom:12, borderBottom:"1px solid rgba(100,160,255,0.1)" }}>{group}</div>
            {items.map((s, i) => <SkillBar key={s.name} name={s.name} pct={s.pct} delay={i * 80} />)}
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:12, letterSpacing:"0.12em", color:"#4da6ff", textTransform:"uppercase", marginTop:48, marginBottom:20, paddingBottom:12, borderBottom:"1px solid rgba(100,160,255,0.1)" }}>Dev Tools &amp; Concepts</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
          {TOOLS.map(t => (
            <span key={t} style={{ padding:"7px 15px", border:"1px solid rgba(100,160,255,0.12)", fontFamily:"'Space Mono',monospace", fontSize:12, color:"#7b8db5", cursor:"default", transition:"all 0.2s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="#00ff9d";e.currentTarget.style.color="#00ff9d";e.currentTarget.style.background="rgba(0,255,157,0.07)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(100,160,255,0.12)";e.currentTarget.style.color="#7b8db5";e.currentTarget.style.background="transparent";}}
            >{t}</span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ background:"#070b14", padding:"100px 64px", position:"relative", zIndex:1 }}>
      <Reveal><SectionLabel>Work History</SectionLabel></Reveal>
      <Reveal delay={80}><h2 style={h2Style}>Experience</h2></Reveal>

      <div style={{ marginTop:56, position:"relative" }}>
        <div style={{ position:"absolute", left:20, top:0, bottom:0, width:1, background:"linear-gradient(to bottom, #00ff9d, transparent)" }} />

        {[
          {
            date:"AUG 2024 – DEC 2024",
            title:"MERN Stack Developer",
            company:"Indeed Endless & Beyond · New Delhi",
            points:[
              "Developed and maintained responsive web apps using MongoDB, React.js, Node.js, and Express.js",
              "Designed and integrated RESTful APIs for seamless client-server data communication",
              "Collaborated with cross-functional teams to debug, test, and optimise application performance",
              "Built reusable React components and managed state with Redux, improving maintainability",
            ],
          },
          {
            date:"2020 – 2024",
            title:"B.Tech in Computer Science",
            company:"Institute of Technology Gopeshwar",
            dim: true,
            points:[
              "CGPA 7.0 / 10 across 4-year program in Computer Science & Technology",
              "Focused coursework in AI, ML, data structures, algorithms, and systems design",
            ],
          },
        ].map((item, i) => (
          <Reveal key={i} delay={i * 150}>
            <div style={{ paddingLeft:60, position:"relative", marginBottom:48 }}>
              <div style={{ position:"absolute", left:14, top:6, width:13, height:13, border:`2px solid ${item.dim ? "#3d4d6e" : "#00ff9d"}`, borderRadius:"50%", background:"#070b14", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <div style={{ width:5, height:5, background: item.dim ? "#3d4d6e" : "#00ff9d", borderRadius:"50%" }} />
              </div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color: item.dim ? "#3d4d6e" : "#00ff9d", letterSpacing:"0.1em", marginBottom:10 }}>{item.date}</div>
              <div style={{ fontSize:21, fontWeight:700, marginBottom:4 }}>{item.title}</div>
              <div style={{ fontSize:14, color: item.dim ? "#7b8db5" : "#4da6ff", fontWeight:500, marginBottom:16 }}>{item.company}</div>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:10 }}>
                {item.points.map(p => (
                  <li key={p} style={{ fontSize:14, color:"#7b8db5", paddingLeft:20, position:"relative", lineHeight:1.75 }}>
                    <span style={{ position:"absolute", left:0, color:"#00ff9d" }}>▹</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [hovered, setHovered] = useState(null);
  return (
    <section id="projects" style={{ background:"#03040a", padding:"100px 64px", position:"relative", zIndex:1 }}>
      <Reveal><SectionLabel>Selected Work</SectionLabel></Reveal>
      <Reveal delay={80}><h2 style={h2Style}>Projects</h2></Reveal>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24, marginTop:60 }}>
        {PROJECTS.map((p, i) => (
          <Reveal key={p.num} delay={i * 120}>
            <div
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                border: `1px solid ${hovered===i ? "rgba(0,255,157,0.35)" : "rgba(100,160,255,0.1)"}`,
                background:"#0f1628", padding:36,
                position:"relative", overflow:"hidden",
                transform: hovered===i ? "translateY(-5px)" : "translateY(0)",
                transition:"all 0.3s ease",
                cursor:"default",
              }}
            >
              {hovered===i && <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(0,255,157,0.05),transparent)", pointerEvents:"none" }} />}
              <div style={{ position:"absolute", top:20, right:26, fontFamily:"'Space Mono',monospace", fontSize:52, fontWeight:700, color:"rgba(0,255,157,0.06)", lineHeight:1 }}>{p.num}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, letterSpacing:"0.12em", color:"#00ff9d", textTransform:"uppercase", marginBottom:14 }}>{p.cat}</div>
              <div style={{ fontSize:22, fontWeight:700, letterSpacing:"-0.5px", marginBottom:8 }}>{p.title}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color:"#7b8db5", marginBottom:14 }}>{p.date}</div>
              <p style={{ fontSize:14, color:"#7b8db5", lineHeight:1.8, marginBottom:18 }}>{p.desc}</p>
              <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:8, marginBottom:22 }}>
                {p.points.map(pt => (
                  <li key={pt} style={{ fontSize:13, color:"#7b8db5", paddingLeft:18, position:"relative", lineHeight:1.7 }}>
                    <span style={{ position:"absolute", left:0, color:"#00ff9d", fontSize:12 }}>→</span>
                    {pt}
                  </li>
                ))}
              </ul>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {p.tags.map(t => (
                  <span key={t} style={{ padding:"4px 10px", background:"rgba(0,255,157,0.07)", border:"1px solid rgba(0,255,157,0.18)", fontFamily:"'Space Mono',monospace", fontSize:11, color:"#00ff9d" }}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ background:"#070b14", padding:"100px 64px", position:"relative", zIndex:1, textAlign:"center" }}>
      <Reveal>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12, fontFamily:"'Space Mono',monospace", fontSize:11, letterSpacing:"0.2em", color:"#00ff9d", textTransform:"uppercase", marginBottom:16 }}>
          Get In Touch
        </div>
      </Reveal>
      <Reveal delay={80}><h2 style={{ ...h2Style, textAlign:"center" }}>Let's Build<br />Something Together</h2></Reveal>
      <Reveal delay={160}><p style={{ color:"#7b8db5", fontSize:16, fontWeight:300, margin:"16px auto 52px", maxWidth:480, lineHeight:1.8 }}>Open to full-time roles, freelance projects, and collaborations in AI/ML and web development.</p></Reveal>

      <Reveal delay={220}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:2, background:"rgba(100,160,255,0.08)", maxWidth:760, margin:"0 auto 60px" }}>
          {[
            ["✉","Email","harshrama2912000@gmail.com","mailto:harshrama2912000@gmail.com"],
            ["📱","Phone","+91 70780 73380","tel:+917078073380"],
            ["📍","Location","Delhi, India",null],
          ].map(([icon,label,val,href]) => (
            <div key={label} style={{ background:"#070b14", padding:"32px 20px", transition:"background 0.2s" }}
              onMouseEnter={e=>e.currentTarget.style.background="#0f1628"}
              onMouseLeave={e=>e.currentTarget.style.background="#070b14"}>
              <div style={{ fontSize:26, marginBottom:14 }}>{icon}</div>
              <div style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color:"#3d4d6e", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>{label}</div>
              <div style={{ fontSize:14, fontWeight:500 }}>
                {href ? <a href={href} style={{ color:"#e8eaf6", textDecoration:"none" }}>{val}</a> : val}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={300}>
        <div style={{ maxWidth:560, margin:"0 auto" }}>
          <h3 style={{ fontSize:"clamp(26px,4vw,42px)", fontWeight:800, letterSpacing:"-1px", marginBottom:18 }}>Available for new opportunities</h3>
          <p style={{ color:"#7b8db5", fontSize:16, marginBottom:32, lineHeight:1.8 }}>Whether it's a full-time role or an exciting side project — if it involves Python, AI/ML, or modern web tech, let's talk.</p>
          <a href="mailto:harshrama2912000@gmail.com" style={{ ...btnGreenStyle, display:"inline-flex", margin:"0 auto" }}>Send a Message ✉</a>
        </div>
      </Reveal>
    </section>
  );
}

/* ── STYLES ─────────────────────────────────────────── */
const h2Style = { fontSize:"clamp(36px,4.5vw,58px)", fontWeight:800, letterSpacing:"-1.5px", marginBottom:16, lineHeight:1 };
const btnGreenStyle = { padding:"13px 34px", background:"#00ff9d", color:"#000", fontFamily:"'Space Mono',monospace", fontSize:12, fontWeight:700, border:"none", cursor:"pointer", letterSpacing:"0.1em", textTransform:"uppercase", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:10, transition:"all 0.2s" };
const btnOutlineStyle = { padding:"13px 34px", border:"1px solid rgba(100,160,255,0.22)", color:"#7b8db5", background:"none", fontFamily:"'Space Mono',monospace", fontSize:12, cursor:"pointer", letterSpacing:"0.1em", textTransform:"uppercase", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:10, transition:"all 0.2s" };

/* ── ROOT APP ───────────────────────────────────────── */
export default function App() {
  const role = useTypewriter(ROLES);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior:"smooth" });

  return (
    <div style={{ background:"#03040a", color:"#e8eaf6", fontFamily:"'Outfit',sans-serif", overflowX:"hidden", minHeight:"100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Outfit:wght@300;400;500;600;700;800&display=swap');
        * { margin:0; padding:0; box-sizing:border-box; }
        html { scroll-behavior:smooth; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-track { background:#03040a; }
        ::-webkit-scrollbar-thumb { background:#3d4d6e; }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(0,255,157,0.5)} 70%{box-shadow:0 0 0 7px rgba(0,255,157,0)} }
        a:hover { opacity:0.8; }
      `}</style>

      <NeuralCanvas />

      {/* NAV */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:200,
        padding:"18px 64px", display:"flex", alignItems:"center", justifyContent:"space-between",
        background: scrolled ? "rgba(3,4,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(100,160,255,0.08)" : "none",
        transition:"all 0.4s ease",
      }}>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:17, color:"#00ff9d" }}>
          &lt;<span style={{ color:"#e8eaf6" }}>harsh</span>.rana /&gt;
        </div>

        <ul style={{ display:"flex", gap:38, listStyle:"none" }}>
          {NAV_LINKS.map(l => (
            <li key={l}>
              <button onClick={() => scrollTo(l)} style={{ background:"none", border:"none", fontFamily:"'Space Mono',monospace", fontSize:11, color:"#7b8db5", cursor:"pointer", letterSpacing:"0.12em", textTransform:"uppercase", transition:"color 0.2s", padding:0 }}
                onMouseEnter={e=>e.currentTarget.style.color="#00ff9d"}
                onMouseLeave={e=>e.currentTarget.style.color="#7b8db5"}>
                {l}
              </button>
            </li>
          ))}
        </ul>

        <div style={{ display:"flex", alignItems:"center", gap:8, fontFamily:"'Space Mono',monospace", fontSize:11, color:"#00ff9d", letterSpacing:"0.08em" }}>
          <div style={{ width:7, height:7, background:"#00ff9d", borderRadius:"50%", animation:"pulse 2s infinite" }} />
          Available for Work
        </div>
      </nav>

      <Hero role={role} />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />

      {/* FOOTER */}
      <footer style={{ background:"#03040a", padding:"28px 64px", borderTop:"1px solid rgba(100,160,255,0.08)", display:"flex", justifyContent:"space-between", alignItems:"center", position:"relative", zIndex:1 }}>
        <div style={{ fontFamily:"'Space Mono',monospace", fontSize:15, color:"#00ff9d" }}>&lt;harsh.rana /&gt;</div>
        <p style={{ fontFamily:"'Space Mono',monospace", fontSize:11, color:"#3d4d6e", letterSpacing:"0.08em" }}>© 2026 · React + Vite · Delhi, India</p>
      </footer>
    </div>
  );
}
