import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import hariImg from "./assets/Images/hari-bg.png";
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronRight, FaPlay } from "react-icons/fa";

const portrait = hariImg;
const profiles = [
  { title: "Hariharan", initials: "HA", tone: "profile-main", description: "The full series, in order", order: ["story", "achievements", "skills", "projects", "about", "journey"] },
  { title: "Recruiter", initials: "R", tone: "profile-recruiter", description: "Resume and achievements first", order: ["story", "achievements", "journey", "skills", "projects", "about"] },
  { title: "Developer", initials: "</>", tone: "profile-dev", description: "Projects and stack first", order: ["projects", "skills", "story", "achievements", "journey", "about"] },
  { title: "Creative", initials: "✦", tone: "profile-creative", description: "Journey and story first", order: ["journey", "about", "projects", "achievements", "skills", "story"] },
];
const shelves = [
  { id: "story", title: "THE FULL STORY", subtitle: "Resume on one screen", tone: "shelf-purple" },
  { id: "achievements", title: "TOP MOMENTS", subtitle: "Impact in numbers", tone: "shelf-red" },
  { id: "skills", title: "MY SKILLS", subtitle: "The tools behind the work", tone: "shelf-blue" },
  { id: "projects", title: "MY PROJECTS", subtitle: "Things I've helped build", tone: "shelf-crimson" },
  { id: "about", title: "ABOUT ME", subtitle: "Behind the code", tone: "shelf-green" },
  { id: "journey", title: "MY JOURNEY", subtitle: "Season by season", tone: "shelf-gold" },
];
const achievements = [
  { metric: "100K+", label: "USERS REACHED", detail: "OTT streaming experience" },
  { metric: "99%+", label: "CRASH-FREE", detail: "Across 8+ releases" },
  { metric: "40%", label: "FEWER FORM BUGS", detail: "CMS-driven validation" },
  { metric: "20+", label: "REST APIS", detail: "Integrated into mobile apps" },
];
const skillGroups = [
  { name: "LANGUAGES", skills: ["JavaScript", "TypeScript"] },
  { name: "FRONTEND", skills: ["React Native", "React", "Hooks", "Navigation"] },
  { name: "STATE & FORMS", skills: ["Redux Toolkit", "Redux-Saga", "React Hook Form", "Zod"] },
  { name: "INTEGRATION", skills: ["REST APIs", "Firebase", "Deep Linking", "WebView"] },
  { name: "MOBILE ENGINEERING", skills: ["Offline Caching", "Performance", "App Store Releases", "Play Store Releases"] },
];
const projects = [
  { name: "MTN MoMo", type: "FINTECH · MOBILE MONEY", description: "Secure international money-transfer journeys, payment flows, CMS-driven validation and encrypted WebView redirection.", accent: "project-momo" },
  { name: "Quickplay", type: "OTT · LIVE TV · VOD", description: "Live television, video on demand and offline downloads for a streaming platform serving 100K+ users.", accent: "project-quickplay" },
  { name: "Enterprise Apps", type: "HRMS · TICKETING", description: "Mobile business workflows and REST API integrations for 5+ clients and 10K+ users.", accent: "project-enterprise" },
  { name: "PharmacyDemo & PickYours", type: "INDEPENDENT BUILDS", description: "Personal React Native projects exploring product experiences, app architecture and mobile UX.", accent: "project-personal" },
];
const jobs = [
  { year: "APR 2025 — APR 2026", company: "Xevyte", role: "Senior Software Engineer · React Native", detail: "Built fintech payment and money-transfer experiences with PCI-conscious flows, React Hook Form, Zod, CMS-driven validation and encrypted WebView redirection. Improved form quality and reusable architecture." },
  { year: "OCT 2024 — MAR 2025", company: "Independent", role: "Freelance React Native Developer", detail: "Delivered three React Native applications and supported end-to-end mobile product development." },
  { year: "APR 2024 — AUG 2024", company: "Quickplay Media", role: "React Native Developer", detail: "Worked on SDK-powered live TV, VOD and offline downloads. Helped reduce app-entry drop-off and seek-related playback errors." },
  { year: "FEB 2021 — FEB 2024", company: "Leora Infotech", role: "React Native Developer", detail: "Integrated 20+ REST APIs and contributed to HRMS and ticketing apps for 5+ clients and 10K+ users, maintaining 99%+ crash-free rates." },
];

const art = {
  "project-momo": <><circle cx="70" cy="70" r="38"/><circle cx="150" cy="120" r="38"/><path d="M108 62h58l-14-14M112 128H54l14 14"/></>,
  "project-quickplay": <><rect x="30" y="35" width="160" height="105" rx="12"/><path d="M95 65l38 23-38 23zM75 165h70"/></>,
  "project-enterprise": <><rect x="40" y="55" width="140" height="100" rx="10"/><path d="M80 55V35h60v20M40 95h140M95 95v18h30V95"/></>,
  "project-personal": <><rect x="45" y="25" width="70" height="140" rx="12"/><rect x="105" y="55" width="70" height="125" rx="12"/><path d="M68 40h24M128 70h24"/></>,
};
const seasonNames = ["The beginning", "Going deeper", "Independent", "Fintech"];
const seasons = [...jobs].reverse();

const Kicker = ({ children }) => <div className="content-kicker"><i/> {children}</div>;

function Intro({ onDone }) {
  const [step, setStep] = useState("title");
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onDone(0);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [onDone]);
  return <div className="intro" role="dialog" aria-modal="true" aria-label="Introduction">
    {step === "title" ? <motion.div key="title" className="intro-title" initial={{ opacity: 0, scale: 1.25, filter: "blur(14px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.3, ease: "easeOut" }}>
      <h2>HARIHARAN</h2><p>THE SERIES</p><img src={portrait} alt=""/>
      <button autoFocus className="btn-primary" onClick={() => setStep("who")}><FaPlay/> Play</button>
    </motion.div> : <motion.div key="who" className="intro-who" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }}>
      <h2>Who's watching?</h2>
      <div className="profile-options">{profiles.map((p, i) => <button autoFocus={i === 0} key={p.title} className="profile-option" onClick={() => onDone(i)}><span className={"profile-avatar " + p.tone}>{i === 0 ? <img src={portrait} alt=""/> : <b>{p.initials}</b>}</span><strong>{p.title}</strong><small>{p.description}</small></button>)}</div>
      <p>Every profile watches the same story. It only changes what plays first.</p>
    </motion.div>}
    <button className="intro-skip" onClick={() => onDone(0)}>Skip intro</button>
  </div>;
}

const seenIntro = () => { try { return sessionStorage.getItem("seen-intro"); } catch { return null; } };

function App() {
  const [intro, setIntro] = useState(() => !seenIntro() && !window.location.hash);
  const [profile, setProfile] = useState(0);
  const [group, setGroup] = useState(0);
  const [season, setSeason] = useState(seasons.length - 1);
  const [menuOpen, setMenuOpen] = useState(false);
  const finish = useState(() => (index) => { setProfile(index); setIntro(false); try { sessionStorage.setItem("seen-intro", "1"); } catch {} })[0];
  const replay = () => { window.scrollTo({ top: 0, behavior: "instant" }); setIntro(true); };
  const scrollShelf = (d) => document.getElementById("episode-shelf")?.scrollBy({ left: d * 330, behavior: "smooth" });
  const job = seasons[season];

  const sections = {
    story: <section key="story" className="story-section content-section" id="story"><Kicker>THE SCREENPLAY</Kicker><h2 className="display-heading">THE FULL STORY</h2>
      <article className="resume">
        <header><div><h3>HARIHARAN A.</h3><p>Senior React Native Developer, Chennai</p></div><a className="btn-primary" href="mailto:hariharana0110@gmail.com"><FaEnvelope/> hariharana0110@gmail.com</a></header>
        <div className="resume-columns">
          <div><h4>Experience</h4>{jobs.map(j => <div className="resume-job" key={j.company}><b>{j.role.split(" · ")[0]}</b><span>{j.company}, {j.year}</span><p>{j.detail}</p></div>)}</div>
          <div><h4>Skills</h4>{skillGroups.map(g => <p className="resume-skill" key={g.name}><b>{g.name}</b>{g.skills.join(", ")}</p>)}<h4>Projects</h4>{projects.map(p => <p className="resume-skill" key={p.name}><b>{p.name}</b>{p.type}</p>)}</div>
        </div>
      </article>
    </section>,

    achievements: <section key="achievements" className="achievement-section content-section" id="achievements"><Kicker>AWARDS SEASON</Kicker><h2 className="display-heading">TOP MOMENTS</h2>
      <div className="achievement-grid">{achievements.map(a => <article className="achievement-card" key={a.label}><div className="laurel" aria-hidden="true">❦</div><strong>{a.metric}</strong><b>{a.label}</b><span>{a.detail}</span></article>)}</div>
    </section>,

    skills: <section key="skills" className="skills-section content-section" id="skills"><Kicker>GENRES</Kicker><h2 className="display-heading">MY SKILL UNIVERSE</h2>
      <div className="skill-universe">
        <div className="skill-tabs">{skillGroups.map((g, i) => <button key={g.name} aria-pressed={group === i} onClick={() => setGroup(i)}><b>{g.name}</b><small>{g.skills.length} skills</small></button>)}</div>
        <motion.div className="skill-tiles" key={group} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}>{skillGroups[group].skills.map(s => <div className="skill-tile" key={s}><i aria-hidden="true">{s.split(/[ -]/).map(w => w[0]).join("").slice(0, 2).toUpperCase()}</i><span>{s}</span></div>)}</motion.div>
      </div>
    </section>,

    projects: <section key="projects" className="projects-section content-section" id="projects"><Kicker>THE ORIGINALS</Kicker><h2 className="display-heading">MY PROJECTS</h2>
      <div className="project-grid">{projects.map((p, i) => <article className={"project-card " + p.accent} key={p.name}><svg viewBox="0 0 220 200" aria-hidden="true">{art[p.accent]}</svg><span className="project-index"><em>H</em> ORIGINAL 0{i + 1}</span><h3>{p.name}</h3><span className="project-type">{p.type}</span><p>{p.description}</p></article>)}</div>
    </section>,

    about: <section key="about" className="about-section content-section" id="about"><div className="about-portrait"><img src={portrait} alt="Hariharan portrait"/></div><div className="about-copy"><div className="content-kicker"><i/> A LITTLE MORE ABOUT ME</div><h2 className="display-heading">BUILT WITH<br/><span>PURPOSE.</span></h2><p>I care about the details users notice and the engineering decisions they don't: thoughtful interactions, maintainable architecture, dependable integrations and smooth performance.</p><div className="about-tags"><span>FINTECH</span><span>STREAMING</span><span>ENTERPRISE</span><span>REACT NATIVE</span></div><div className="about-socials"><a href="https://github.com/Hariharan09" target="_blank" rel="noreferrer"><FaGithub/> GITHUB</a><a href="https://www.linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noreferrer"><FaLinkedin/> LINKEDIN</a><a href="mailto:hariharana0110@gmail.com"><FaEnvelope/> EMAIL</a></div></div></section>,

    journey: <section key="journey" className="journey-section content-section" id="journey"><Kicker>{seasons.length} SEASONS</Kicker><h2 className="display-heading">MY JOURNEY</h2>
      <div className="season-tabs">{seasons.map((j, i) => <button key={j.company} aria-pressed={season === i} onClick={() => setSeason(i)}><small>SEASON 0{i + 1}</small>{seasonNames[i]}</button>)}</div>
      <div className="season-head"><h3>{job.company}</h3><p>{job.role}, {job.year}</p></div>
      <motion.div className="episodes" key={season} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>{job.detail.split(". ").map((d, i) => <article className={"episode tone-" + i} key={d}><small>EPISODE 0{i + 1}</small><p>{d.replace(/\.$/, "")}.</p></article>)}</motion.div>
    </section>,
  };

  return <MotionConfig reducedMotion="user"><div className="series-site">
    {intro && <Intro onDone={finish}/>}
    <header className="series-nav">
      <a className="series-logo" href="#home"><span>H</span> SERIES</a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>☰</button>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>{[["Home","home"],["Resume","story"],["Moments","achievements"],["Skills","skills"],["Originals","projects"],["About","about"],["Journey","journey"]].map(([label,id]) => <a key={id} href={"#"+id} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-contact" href="mailto:hariharana0110@gmail.com">Let's talk</a>
      <button className={"nav-profile " + profiles[profile].tone} onClick={replay} aria-label="Switch profile">{profiles[profile].initials}</button>
    </header>
    <main>
      <section className="series-hero" id="home">
        <div className="hero-copy">
          <p className="series-eyebrow"><em>H</em> SERIES</p>
          <h1>HARIHARAN</h1>
          <p className="hero-subtitle">THE SERIES</p>
          <div className="hero-meta"><span className="badge">5+ years</span><span>Fintech & OTT</span><span>20+ APIs</span><span>8+ releases</span></div>
          <p className="hero-role">SENIOR REACT NATIVE DEVELOPER</p>
          <p className="hero-description">I build reliable, high-performance mobile experiences, from international payments to streaming products used by 100K+ people.</p>
          <div className="hero-actions"><button className="btn-primary" onClick={replay}><FaPlay/> Play intro</button><a className="btn-outline" href="#story">View resume</a></div>
        </div>
        <div className="hero-portrait-wrap"><div className="hero-red-glow"/><img src={portrait} alt="Portrait of Hariharan"/></div>
        <div className="hero-bottom-fade"/>
      </section>

      <section className="continue-section">
        <div className="continue-heading"><h2>Continue Exploring</h2><div className="shelf-controls"><button onClick={() => scrollShelf(-1)} aria-label="Scroll left">‹</button><button onClick={() => scrollShelf(1)} aria-label="Scroll right">›</button></div></div>
        <div className="episode-shelf" id="episode-shelf">{profiles[profile].order.map((id, i) => { const s = shelves.find(x => x.id === id); return <a href={"#"+s.id} className={"episode-card "+s.tone} key={s.id}><span className="episode-info"><small>EPISODE 0{i+1}</small><b>{s.title}</b><em>{s.subtitle}</em></span><span className="episode-play"><FaPlay/></span></a>; })}</div>
      </section>

      {profiles[profile].order.map(id => sections[id])}

      <section className="to-be-continued"><div className="content-kicker"><i/> THE NEXT EPISODE</div><h2>TO BE CONTINUED<span>...</span></h2><p>HARIHARAN A. <b>·</b> SENIOR REACT NATIVE DEVELOPER</p><div className="continued-actions"><a href="mailto:hariharana0110@gmail.com">LET'S BUILD <FaChevronRight/></a><a href="#home">BACK TO TOP ↑</a><button onClick={replay}>REPLAY INTRO</button></div><div className="footer-socials"><a href="https://github.com/Hariharan09" target="_blank" rel="noreferrer"><FaGithub/></a><a href="https://www.linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noreferrer"><FaLinkedin/></a><a href="mailto:hariharana0110@gmail.com"><FaEnvelope/></a></div><small className="copyright">© {new Date().getFullYear()} HARIHARAN A. · ALL RIGHTS RESERVED</small></section>
    </main>
  </div></MotionConfig>;
}
export default App;