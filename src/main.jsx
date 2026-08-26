import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Download,
  Menu, X, Code2, Database, Server, ShieldCheck, Layers3, ExternalLink,
  ChevronDown, Sparkles
} from "lucide-react";
import "./styles.css";

const profile = {
  name: "Ruban Williams",
  role: "Full-Stack Software Developer",
  tagline: "I build scalable enterprise applications, reliable APIs, and clean user experiences.",
  email: "rubanwilliams09@gmail.com",
  phone: "+91 6374868767",
  location: "Tamil Nadu, India",
  linkedin: "https://linkedin.com/in/rubanwilliams",
  github: "https://github.com/",
};

const skills = [
  { title: "Backend", icon: Server, items: ["Java", "Spring Boot", "Hibernate", "PHP", "Laravel", "CodeIgniter", "Node.js"] },
  { title: "Frontend", icon: Code2, items: ["React.js", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap", "MUI / Ant Design"] },
  { title: "Data & APIs", icon: Database, items: ["MySQL", "MongoDB", "REST APIs", "JWT Authentication", "SAP API Integration"] },
  { title: "Engineering", icon: ShieldCheck, items: ["Git", "Postman", "RBAC", "Agile / Scrum", "Microservices", "Server-side Pagination"] },
];

const projects = [
  {
    number: "01",
    title: "Blue Taxi",
    subtitle: "Driver & Trip Management APIs",
    description: "A Laravel REST API backend for taxi dispatch operations covering driver onboarding, trip lifecycle management, authentication, and role separation.",
    impact: "20+ REST endpoints · 35% faster driver onboarding",
    stack: ["Laravel", "PHP", "MySQL", "JWT", "REST API"],
    accent: "blue",
  },
  {
    number: "02",
    title: "Asset Management System",
    subtitle: "Enterprise Asset Lifecycle Platform",
    description: "Centralized platform for asset transfers, scrapping, replacements and renewals, with role-based dashboards for auditors, managers and finance teams.",
    impact: "200+ assets · 5 departments · 40% less audit preparation",
    stack: ["Java", "Spring Boot", "React", "MongoDB", "RBAC"],
    accent: "violet",
  },
  {
    number: "03",
    title: "Audit Log Dashboard",
    subtitle: "Security Log Investigation Platform",
    description: "Full-stack dashboard for bulk audit-log ingestion, server-side filtering, search, sorting and pagination, built with React, Node.js, Express and MongoDB.",
    impact: "Bulk upload · server-side data operations · auto refresh",
    stack: ["React", "Node.js", "Express", "MongoDB", "MUI"],
    accent: "cyan",
  },
  {
    number: "04",
    title: "Neram",
    subtitle: "Task & Timesheet Manager",
    description: "Workflow management system for task logging, timesheets, report generation and three-tier access control with scheduled reporting.",
    impact: "50+ employees · 30% less reporting overhead",
    stack: ["Spring Boot", "React", "MongoDB", "JWT", "Scheduler"],
    accent: "orange",
  },
  {
    number: "05",
    title: "Trove",
    subtitle: "Internal Knowledge & Chat Platform",
    description: "Real-time knowledge-sharing platform with direct messages, group circles, read receipts and message history using WebSocket communication.",
    impact: "30+ team members · 60% fewer cross-team email threads",
    stack: ["Spring Boot", "TypeScript", "MongoDB", "WebSocket"],
    accent: "pink",
  },
  {
    number: "06",
    title: "Agreement & Compliance Portal",
    subtitle: "Policy & Document Workflow",
    description: "Laravel and MySQL application for agreement management, document versioning, policy distribution and role-based access.",
    impact: "150+ agreements · 80% of policy distribution automated",
    stack: ["Laravel", "PHP", "MySQL", "RBAC"],
    accent: "green",
  },
];

const experience = [
  {
    period: "Mar 2025 — Present",
    company: "VNET Cloud Private Limited",
    role: "Software Developer",
    location: "Puducherry, India",
    points: [
      "Lead development of three enterprise applications with a team of four.",
      "Design core APIs and role-based access systems serving 500+ daily active users.",
      "Architect full-stack solutions using Laravel, Spring Boot, React.js and MongoDB.",
      "Mentor junior developers through code reviews and pair programming.",
      "Coordinate with stakeholders on features, estimates and Agile sprint delivery."
    ]
  },
  {
    period: "Oct 2024 — Feb 2025",
    company: "Freelancer",
    role: "Software Developer",
    location: "Remote",
    points: [
      "Built role-based Laravel and MySQL admin applications.",
      "Developed a logistics dashboard with real-time shipment tracking and SMS notifications.",
      "Delivered a Bootstrap/AJAX CMS for an education client.",
      "Completed 5+ client projects within scope and budget."
    ]
  },
  {
    period: "Jul 2022 — Sep 2024",
    company: "Hema's Enterprises Private Limited",
    role: "Jr. Developer",
    location: "Cuddalore, Tamil Nadu",
    points: [
      "Built full-stack applications with Java, Spring Boot and React.js.",
      "Integrated SAP APIs for bi-directional ERP data synchronization.",
      "Delivered four Laravel/MySQL solutions for compliance, tasks, transport and meetings.",
      "Automated policy distribution across 150+ company agreements."
    ]
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 500);
      const sections = ["home", "about", "skills", "projects", "experience", "contact"];
      const current = sections.find(id => {
        const el = document.getElementById(id);
        return el && window.scrollY >= el.offsetTop - 180 && window.scrollY < el.offsetTop + el.offsetHeight - 180;
      });
      if (current) setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = id => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <div className="noise" />
      <header className="nav">
        <button className="brand" onClick={() => go("home")} aria-label="Go home">
          <span className="brand-mark">RW</span>
          <span>RUBAN<span className="dot">.</span></span>
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["home", "about", "skills", "projects", "experience", "contact"].map(item =>
            <button key={item} className={active === item ? "active" : ""} onClick={() => go(item)}>
              {item}
            </button>
          )}
        </nav>

        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={16}/></a>
        <button className="menu-btn" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-grid" />
          <div className="hero-copy reveal">
            <div className="eyebrow"><Sparkles size={15}/> AVAILABLE FOR OPPORTUNITIES</div>
            <h1>Building software<br/><span>that moves ideas</span><br/>into reality.</h1>
            <p className="hero-text">{profile.tagline} Specialized in Java/Spring Boot, Laravel, React.js and modern database-driven systems.</p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={() => go("projects")}>Explore my work <ArrowUpRight size={18}/></button>
              <a className="ghost-btn" href="/Ruban_Williams_Resume.pdf" download><Download size={17}/> Download resume</a>
            </div>
            <div className="mini-stats">
              <div><strong>3+</strong><span>Years experience</span></div>
              <div><strong>20+</strong><span>REST endpoints</span></div>
              <div><strong>500+</strong><span>Daily active users</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="orb orb-one" />
            <div className="orb orb-two" />
            <div className="code-card">
              <div className="window-bar"><i/><i/><i/><span>ruban.dev</span></div>
              <pre><code><span className="pink">const</span> developer = {"{"}
{"\n"}  name: <span className="green">"Ruban Williams"</span>,
{"\n"}  stack: [<span className="green">"Java"</span>, <span className="green">"Laravel"</span>,
{"\n"}          <span className="green">"React"</span>, <span className="green">"MongoDB"</span>],
{"\n"}  focus: <span className="green">"scalable systems"</span>,
{"\n"}  mindset: <span className="green">"build • learn • improve"</span>
{"\n"}{"}"}</code></pre>
              <div className="code-status"><span className="pulse"/> systems online</div>
            </div>
          </div>
          <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><ChevronDown size={16}/></div>
        </section>

        <section id="about" className="section about">
          <div className="section-label">01 — ABOUT</div>
          <div className="about-grid">
            <div>
              <h2>I turn complex requirements into <em>simple, dependable software.</em></h2>
            </div>
            <div className="about-copy">
              <p>I'm Ruban, a full-stack software developer with 3+ years of experience building enterprise web applications across compliance, asset management, logistics and taxi-dispatch domains.</p>
              <p>My work sits at the intersection of backend architecture and practical product development. I enjoy designing APIs, modelling data, building responsive interfaces and turning business workflows into maintainable systems.</p>
              <div className="about-pills"><span>Problem Solver</span><span>API Builder</span><span>Full-Stack</span><span>Team Mentor</span></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills">
          <div className="section-label">02 — TOOLKIT</div>
          <div className="section-head"><h2>Tools I use to<br/><em>build things.</em></h2><p>From database design to polished frontend experiences, I work across the stack.</p></div>
          <div className="skill-grid">
            {skills.map(({title, icon: Icon, items}) => <article className="skill-card" key={title}>
              <div className="skill-icon"><Icon size={22}/></div><h3>{title}</h3>
              <div className="skill-list">{items.map(x => <span key={x}>{x}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section id="projects" className="section projects">
          <div className="section-label">03 — SELECTED WORK</div>
          <div className="section-head"><h2>Projects with<br/><em>real outcomes.</em></h2><p>Selected systems that showcase my approach to architecture, APIs, data and user experience.</p></div>
          <div className="project-grid">
            {projects.map(p => <article className={`project-card ${p.accent}`} key={p.title}>
              <div className="project-top"><span>{p.number}</span><ArrowUpRight size={21}/></div>
              <div className="project-visual"><div className="project-lines"/><Layers3 size={46}/></div>
              <div className="project-body">
                <div className="project-kicker">{p.subtitle}</div><h3>{p.title}</h3><p>{p.description}</p>
                <div className="impact">{p.impact}</div>
                <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
              </div>
            </article>)}
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="section-label">04 — EXPERIENCE</div>
          <div className="section-head"><h2>Where I've<br/><em>made an impact.</em></h2><p>A progression from hands-on development to leading enterprise application delivery.</p></div>
          <div className="timeline">
            {experience.map((e, i) => <article className="timeline-item" key={e.company}>
              <div className="timeline-marker">{String(i+1).padStart(2,"0")}</div>
              <div className="timeline-date">{e.period}</div>
              <div className="timeline-content"><div className="company">{e.company}</div><h3>{e.role}</h3><div className="location"><MapPin size={13}/>{e.location}</div>
                <ul>{e.points.map(x => <li key={x}>{x}</li>)}</ul>
              </div>
            </article>)}
          </div>
        </section>

        <section className="section education">
          <div className="education-card">
            <div className="section-label">05 — EDUCATION</div>
            <div className="edu-main"><div><h2>M.Sc Computer Science</h2><p>St. Joseph's College of Arts and Science (Autonomous), Cuddalore</p></div><strong>81%</strong><span>2020 — 2022</span></div>
            <div className="edu-main secondary"><div><h2>B.Sc Computer Science</h2><p>St. Joseph's College of Arts and Science (Autonomous), Cuddalore</p></div><strong>72%</strong><span>2017 — 2020</span></div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="contact-glow"/>
          <div className="section-label">06 — CONTACT</div>
          <div className="contact-inner">
            <div><div className="eyebrow"><span className="pulse"/> OPEN TO NEW OPPORTUNITIES</div><h2>Have a project<br/>in mind? <em>Let's build it.</em></h2></div>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail size={19}/><span>{profile.email}</span><ArrowUpRight size={17}/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/><span>LinkedIn</span><ArrowUpRight size={17}/></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/><span>GitHub</span><ArrowUpRight size={17}/></a>
              <a href={`tel:${profile.phone}`}><Phone size={19}/><span>{profile.phone}</span><ArrowUpRight size={17}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} Ruban Williams</span><span>Designed & built with React + Vite</span><button onClick={() => go("home")}>BACK TO TOP ↑</button></footer>
      {showTop && <button className="floating-top" onClick={() => go("home")} aria-label="Back to top">↑</button>}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
