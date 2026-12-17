import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import hariImg from "./assets/Images/hari-bg.png";
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronRight, FaPlay, FaArrowDown, FaDownload, FaExternalLinkAlt } from "react-icons/fa";

const portrait = hariImg;
const profiles = [
  { title: "Hariharan", tag: "THE FULL STORY", initials: "HA", tone: "profile-main", description: "The full story, in order." },
  { title: "Recruiter", tag: "RESUME & ACHIEVEMENTS", initials: "R", tone: "profile-recruiter", description: "Resume, impact and experience." },
  { title: "Developer", tag: "PROJECTS & CODE", initials: "</>", tone: "profile-dev", description: "Projects, stack and engineering." },
];
const shelves = [
  { id: "story", eyebrow: "EPISODE 01", title: "THE FULL STORY", subtitle: "Where it all began", tone: "shelf-purple", icon: "✦" },
  { id: "achievements", eyebrow: "EPISODE 02", title: "MY ACHIEVEMENTS", subtitle: "Impact in every release", tone: "shelf-red", icon: "↗" },
  { id: "skills", eyebrow: "EPISODE 03", title: "MY SKILLS", subtitle: "The tools behind the work", tone: "shelf-blue", icon: "⌘" },
  { id: "projects", eyebrow: "EPISODE 04", title: "MY PROJECTS", subtitle: "Things I've helped build", tone: "shelf-crimson", icon: "▣" },
  { id: "journey", eyebrow: "EPISODE 05", title: "MY JOURNEY", subtitle: "The chapters so far", tone: "shelf-gold", icon: "◷" },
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

function App() {
  const [profile, setProfile] = useState(0);
  const [activeJob, setActiveJob] = useState(0);
  const [activeProject, setActiveProject] = useState(-1);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollShelf = (direction) => document.getElementById("episode-shelf")?.scrollBy({ left: direction * 330, behavior: "smooth" });

  return <div className="series-site">
    <header className="series-nav">
      <a className="series-logo" href="#home"><span>H</span> SERIES</a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>{[["Home","home"],["Resume","story"],["Achievements","achievements"],["Skills","skills"],["Projects","projects"],["About","about"],["Journey","journey"]].map(([label,id]) => <a key={id} href={"#"+id} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-contact" href="mailto:hariharana0110@gmail.com">LET'S TALK <span>↗</span></a>
    </header>

    <main>
      <section className="series-hero" id="home">
        <div className="hero-copy">
          <p className="series-eyebrow"><i/> THE DEVELOPER SERIES</p>
          <h1>HARIHARAN<span>.</span></h1>
          <p className="hero-subtitle">SENIOR REACT NATIVE DEVELOPER</p>
          <div className="hero-meta"><span>5+ YEARS</span><b>•</b><span>FINTECH & OTT</span><b>•</b><span>20+ APIS</span><b>•</b><span>8+ RELEASES</span></div>
          <p className="hero-description">I build reliable, high-performance mobile experiences — from international payments to streaming products used by 100K+ people.</p>
          <div className="hero-actions"><a className="btn-primary" href="#projects"><FaPlay/> PLAY INTRO</a><a className="btn-outline" href="#journey"><FaDownload/> VIEW EXPERIENCE</a></div>
          <p className="hero-caption">REACT NATIVE <span>·</span> JAVASCRIPT <span>·</span> TYPESCRIPT <span>·</span> MOBILE ENGINEERING</p>
        </div>
        <div className="hero-portrait-wrap"><div className="hero-red-glow"/><img src={portrait} alt="Portrait of Hariharan" onError={(e) => { e.currentTarget.style.opacity = "0"; }}/><div className="portrait-label">BUILDING WHAT'S NEXT</div></div>
        <div className="hero-bottom-fade"/>
      </section>

      <section className="profile-section">
        <div className="section-overline">SELECT YOUR EXPERIENCE</div><h2>Who's watching?</h2>
        <div className="profile-options">{profiles.map((p,i)=><button key={p.title} className={"profile-option "+(profile===i?"profile-selected":"")} onClick={()=>setProfile(i)}><span className={"profile-avatar "+p.tone}>{i===0?<img src={portrait} alt=""/>:<b>{p.initials}</b>}</span><strong>{p.title}</strong><small>{p.description}</small>{profile===i&&<em>SELECTED</em>}</button>)}</div>
        <p className="profile-footnote">{profile===0?"EVERY PROFILE WATCHES THE SAME TRUE STORY — THE VIEW JUST CHANGES.":profile===1?"A CLEAR VIEW OF EXPERIENCE, ACHIEVEMENTS AND DELIVERY.":"A CLOSER LOOK AT PROJECTS, TOOLS AND ENGINEERING DECISIONS."}</p>
      </section>

      <section className="continue-section">
        <div className="continue-heading"><div><span className="section-overline">PICK UP WHERE YOU LEFT OFF</span><h2>Continue Exploring</h2></div><div className="shelf-controls"><button onClick={()=>scrollShelf(-1)} aria-label="Scroll left">‹</button><button onClick={()=>scrollShelf(1)} aria-label="Scroll right">›</button></div></div>
        <div className="episode-shelf" id="episode-shelf">{shelves.map((s,i)=><a href={"#"+s.id} className={"episode-card "+s.tone} key={s.id}><span className="episode-icon">{s.icon}</span><span className="episode-info"><small>{s.eyebrow}</small><b>{s.title}</b><em>{s.subtitle}</em></span><span className="episode-number">0{i+1}</span><span className="episode-play"><FaPlay/></span></a>)}</div>
      </section>

      <section className="story-section content-section" id="story">
        <div className="content-kicker"><i/> THE SCREENPLAY</div><h2 className="display-heading">THE FULL STORY</h2>
        <div className="story-grid"><div className="story-poster"><div className="poster-glow"/><span className="poster-mark">HA.</span><div className="poster-title">HARIHARAN A.<small>THE ENGINEER BEHIND THE EXPERIENCE</small></div></div><div className="story-text"><p className="story-lead">A React Native engineer focused on building mobile products that feel effortless, perform reliably and solve real problems.</p><p>My work spans fintech, OTT streaming and enterprise applications. I've built payment journeys, integrated APIs, improved app performance, and helped ship mobile experiences to real users across multiple releases.</p><div className="story-facts"><div><small>FOCUS</small><b>Mobile Engineering</b></div><div><small>DOMAINS</small><b>Fintech · OTT · SaaS</b></div><div><small>EXPERIENCE</small><b>5+ Years</b></div><div><small>APPROACH</small><b>Quality · Scale · UX</b></div></div><a className="inline-link" href="#journey">EXPLORE MY JOURNEY <FaChevronRight/></a></div></div>
      </section>

      <section className="achievement-section content-section" id="achievements"><div className="content-kicker"><i/> THE HIGHLIGHTS</div><h2 className="display-heading">MY ACHIEVEMENTS</h2><p className="section-intro">The impact behind the interfaces — measured in reliability, scale and better experiences.</p><div className="achievement-grid">{achievements.map(a=><article className="achievement-card" key={a.label}><strong>{a.metric}</strong><b>{a.label}</b><span>{a.detail}</span></article>)}</div></section>

      <section className="skills-section content-section" id="skills"><div className="content-kicker"><i/> THE ENGINE ROOM</div><h2 className="display-heading">MY SKILL UNIVERSE</h2><p className="section-intro">A practical toolkit for shipping production-ready mobile applications.</p><div className="skill-universe">{skillGroups.map((g,i)=><article className="skill-group" key={g.name}><div className="skill-group-title"><span>0{i+1}</span><h3>{g.name}</h3></div><div className="skill-chips">{g.skills.map(s=><span key={s}>{s}</span>)}</div></article>)}</div></section>

      <section className="projects-section content-section" id="projects"><div className="content-kicker"><i/> THE ORIGINALS</div><h2 className="display-heading">MY PROJECTS</h2><p className="section-intro">A selection of products and experiences I've contributed to.</p><div className="project-grid">{projects.map((p,i)=><article className={"project-card "+p.accent} key={p.name}><button className="project-card-button" onClick={()=>setActiveProject(activeProject===i?-1:i)}><span className="project-index">ORIGINAL 0{i+1}</span><span className="project-art-title">{p.name}</span><span className="project-type">{p.type}</span><span className="project-expand">{activeProject===i?"−":"+"}</span></button><AnimatePresence>{activeProject===i&&<motion.div className="project-details" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><p>{p.description}</p></motion.div>}</AnimatePresence></article>)}</div><p className="project-note">App Store and Google Play links will be added after the exact public listings are verified.</p></section>

      <section className="about-section content-section" id="about"><div className="about-portrait"><img src={portrait} alt="Hariharan portrait"/></div><div className="about-copy"><div className="content-kicker"><i/> A LITTLE MORE ABOUT ME</div><h2 className="display-heading">BUILT WITH<br/><span>PURPOSE.</span></h2><p>I care about the details users notice and the engineering decisions they don't: thoughtful interactions, maintainable architecture, dependable integrations and smooth performance.</p><div className="about-tags"><span>FINTECH</span><span>STREAMING</span><span>ENTERPRISE</span><span>REACT NATIVE</span></div><div className="about-socials"><a href="https://github.com/Hariharan09" target="_blank" rel="noreferrer"><FaGithub/> GITHUB</a><a href="https://www.linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noreferrer"><FaLinkedin/> LINKEDIN</a><a href="mailto:hariharana0110@gmail.com"><FaEnvelope/> EMAIL</a></div></div></section>

      <section className="journey-section content-section" id="journey"><div className="content-kicker"><i/> THE CHAPTERS SO FAR</div><h2 className="display-heading">MY JOURNEY</h2><div className="journey-list">{jobs.map((job,i)=><article className={"journey-item "+(activeJob===i?"journey-active":"")} key={job.company}><button onClick={()=>setActiveJob(activeJob===i?-1:i)}><span className="journey-year">{job.year}</span><span className="journey-role"><b>{job.role}</b><small>{job.company}</small></span><span className="journey-toggle">{activeJob===i?"−":"+"}</span></button><AnimatePresence>{activeJob===i&&<motion.div className="journey-detail" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}><p>{job.detail}</p></motion.div>}</AnimatePresence></article>)}</div></section>

      <section className="to-be-continued"><div className="content-kicker"><i/> THE NEXT EPISODE</div><h2>TO BE CONTINUED<span>...</span></h2><p>HARIHARAN A. <b>·</b> SENIOR REACT NATIVE DEVELOPER</p><div className="continued-actions"><a href="mailto:hariharana0110@gmail.com">LET'S BUILD <FaChevronRight/></a><a href="#home">BACK TO TOP ↑</a></div><div className="footer-socials"><a href="https://github.com/Hariharan09" target="_blank" rel="noreferrer"><FaGithub/></a><a href="https://www.linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noreferrer"><FaLinkedin/></a><a href="mailto:hariharana0110@gmail.com"><FaEnvelope/></a></div><small className="copyright">© {new Date().getFullYear()} HARIHARAN A. · ALL RIGHTS RESERVED</small></section>
    </main>
  </div>;
}
export default App;