import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaPlay, FaGithub, FaLinkedin, FaArrowRight, FaChevronLeft, FaChevronRight, FaCode, FaMobileAlt, FaLayerGroup, FaEnvelope } from "react-icons/fa";
import portrait from "./assets/Images/hariharan-profile.jpg";

const roles = [
 {company:"Xevyte",role:"Senior Software Engineer · React Native",date:"APR 2025 — APR 2026",items:["PCI-compliant international money-transfer journeys with React Hook Form, Zod and CMS-driven validation; around 40% fewer form bugs.","AES-encrypted WebView payment redirection and reusable components across 12+ feature screens, reducing duplication by around 35%.","Offline caching that improved perceived performance by around 50% in low-network regions."]},
 {company:"Freelance",role:"Independent React Native Developer",date:"OCT 2024 — MAR 2025",items:["Delivered three React Native applications end-to-end.","Worked on New Architecture and Expo SDK upgrades."]},
 {company:"Quickplay Media",role:"React Native Developer",date:"APR 2024 — AUG 2024",items:["Contributed to Quickplay SDK-powered live TV, VOD and offline downloads for 100K+ users.","Helped lower app-entry drop-off by around 25% and seek-related playback errors by around 60%."]},
 {company:"Leora Infotech",role:"React Native Developer",date:"FEB 2021 — FEB 2024",items:["Integrated 20+ REST APIs and supported applications with 99%+ crash-free rates.","Built HRMS and ticket-management apps for 5+ clients and 10K+ users.","Improved issue resolution by around 40% through structured logging and error handling."]}
];
const skills = ["React Native","JavaScript ES6+","TypeScript","React Hooks","Redux Toolkit","Redux-Saga","React Navigation","React Hook Form","Zod","REST APIs","Firebase","Quickplay SDK","Deep Linking","Fabric","TurboModules","Offline Caching","Performance","CI/CD","App Store Releases","Play Store Releases"];
const projects = [
 {name:"Fintech · MoMo",type:"PROFESSIONAL WORK",desc:"Secure money-transfer and payment experiences, reusable feature systems and resilient form workflows.",tags:["React Native","Payments","Zod"],tone:"rose"},
 {name:"OTT · Streaming",type:"PROFESSIONAL WORK",desc:"Live TV, video-on-demand and offline playback experiences built with Quickplay SDK.",tags:["Quickplay SDK","Playback","Deep Linking"],tone:"violet"},
 {name:"Enterprise · HRMS",type:"PROFESSIONAL WORK",desc:"Business workflows, REST API integrations and role-driven administration experiences.",tags:["REST APIs","Redux-Saga","Enterprise"],tone:"gold"},
 {name:"PharmacyDemo",type:"PERSONAL PROJECT",desc:"A mobile pharmacy shopping concept with product discovery and cart-oriented flows.",tags:["React Native","Redux Toolkit"],tone:"green",url:"https://github.com/Hariharan09/PharmacyDemo"},
 {name:"PickYours",type:"PERSONAL PROJECT",desc:"A marketplace-style mobile concept focused on browsing listings and straightforward interactions.",tags:["React Native","Mobile UI"],tone:"blue",url:"https://github.com/Hariharan09/PickYours"}
];
function ProfileGate({enter}) {
 return <motion.div className="gate" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:1.04}} transition={{duration:.7}}>
  <div className="gate-glow"/><p className="eyebrow">A PERSONAL SHOWCASE</p><h1>Who's watching?</h1>
  <button className="profile-choice" onClick={enter}><span className="profile-photo"><img src={portrait} alt="Hariharan A"/></span><span>Hariharan</span></button>
  <p className="gate-hint">SELECT YOUR PROFILE TO ENTER</p>
 </motion.div>
}
function App(){
 const [entered,setEntered]=useState(false); const [expanded,setExpanded]=useState(0);
 const scrollRow=(id,dir)=>document.getElementById(id)?.scrollBy({left:dir*360,behavior:"smooth"});
 return <div className="stream-app">
 <AnimatePresence>{!entered&&<ProfileGate enter={()=>setEntered(true)}/>}</AnimatePresence>
 <header className="stream-nav"><a className="brand" href="#home">HARI<span>FLIX</span></a><nav><a href="#home">Home</a><a href="#story">My Story</a><a href="#projects">Projects</a><a href="#experience">Experience</a></nav><a className="nav-contact" href="#contact">Let's talk <FaArrowRight/></a></header>
 <main>
 <section id="home" className="billboard">
  <div className="billboard-bg"/><div className="billboard-copy">
   <p className="eyebrow"><span className="live-dot"/> FEATURED CREATOR · SOFTWARE ENGINEERING</p>
   <h1>HARIHARAN<br/><em>A.</em></h1><h2>Senior React Native Developer</h2>
   <p className="billboard-desc">I build mobile experiences that move people — from secure fintech journeys to streaming platforms and enterprise apps.</p>
   <div className="billboard-actions"><a className="play-btn" href="#story"><FaPlay/> Explore my story</a><a className="more-btn" href="#projects">More info <FaArrowRight/></a></div>
   <div className="stats"><div><b>5+</b><span>YEARS EXPERIENCE</span></div><div><b>100K+</b><span>USERS REACHED</span></div><div><b>99%+</b><span>CRASH-FREE APPS</span></div></div>
  </div><div className="hero-person"><img src={portrait} alt="Hariharan portrait"/><div className="portrait-shade"/></div>
  <div className="billboard-bottom"><span>ORIGINAL SERIES</span><span>THE ENGINEER BEHIND THE EXPERIENCE</span></div>
 </section>
 <section className="shelf-wrap"><div className="section-heading"><div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Continue exploring</h2></div><div className="row-controls"><button onClick={()=>scrollRow("explore-row",-1)} aria-label="Scroll left"><FaChevronLeft/></button><button onClick={()=>scrollRow("explore-row",1)} aria-label="Scroll right"><FaChevronRight/></button></div></div>
 <div className="shelf" id="explore-row">
  {[["MY STORY","A little about the person behind the apps","story","rose"],["MY SKILLS","The tools in my engineering toolkit","skills","blue"],["MY PROJECTS","Products, platforms and personal builds","projects","violet"],["EXPERIENCE","The chapters that shaped my career","experience","gold"],["LET'S CONNECT","The next great thing starts here","contact","green"]].map(([t,d,href,c],i)=><a className={"shelf-card "+c} href={"#"+href} key={t}><span className="card-index">0{i+1}</span><div><small>HARIHARAN ORIGINAL</small><h3>{t}</h3><p>{d}</p></div><FaArrowRight className="card-arrow"/></a>)}
 </div></section>
 <section id="story" className="story-section"><div className="story-photo"><img src={portrait} alt="Hariharan A"/><span>THE FULL STORY</span></div><div className="story-copy"><p className="eyebrow">BEHIND THE BUILD</p><h2>More than code.<br/><i>A story of impact.</i></h2><p>I'm Hariharan A, a Senior React Native Developer with 5+ years of experience building cross-platform iOS and Android applications across fintech, OTT streaming and enterprise SaaS.</p><p>I enjoy turning complex product requirements into reliable mobile experiences — from secure payment flows and API integrations to playback optimization, offline support and reusable component systems.</p><div className="story-facts"><span><FaMobileAlt/> iOS & Android</span><span><FaCode/> Product-minded engineering</span><span><FaLayerGroup/> Scalable UI systems</span></div></div></section>
 <section id="skills" className="skills-section"><div className="section-heading"><div><p className="eyebrow">THE TOOLKIT</p><h2>My skills</h2><p className="subcopy">The technologies behind the experiences.</p></div></div><div className="skill-cloud">{skills.map((s,i)=><motion.span key={s} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:(i%8)*.045}} whileHover={{y:-5,rotate:(i%2?1:-1)}}>{s}</motion.span>)}</div></section>
 <section id="projects" className="projects-section"><div className="section-heading"><div><p className="eyebrow">FEATURED TITLES</p><h2>My projects</h2><p className="subcopy">A selection of professional contributions and personal builds.</p></div><div className="row-controls"><button onClick={()=>scrollRow("project-row",-1)} aria-label="Scroll projects left"><FaChevronLeft/></button><button onClick={()=>scrollRow("project-row",1)} aria-label="Scroll projects right"><FaChevronRight/></button></div></div><div className="project-shelf" id="project-row">{projects.map((p,i)=><motion.article key={p.name} className={"project-card "+p.tone} whileHover={{y:-10,scale:1.025,rotateY:-3}} transition={{type:"spring",stiffness:220,damping:18}}><div className="project-art"><span>0{i+1}</span><strong>{p.name.split(" · ")[0]}</strong><i>{p.name.includes("·")?p.name.split("·")[1]:"MOBILE EXPERIENCE"}</i></div><div className="project-info"><small>{p.type}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.url&&<a href={p.url} target="_blank" rel="noreferrer">View source <FaArrowRight/></a>}</div></motion.article>)}</div></section>
 <section id="experience" className="experience-section"><div className="section-heading"><div><p className="eyebrow">PREVIOUSLY ON HARIHARAN</p><h2>The journey so far</h2></div></div><div className="timeline">{roles.map((r,i)=><motion.article key={r.company} className={"episode "+(expanded===i?"active":"")} initial={{opacity:0,x:-25}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.1}}><button onClick={()=>setExpanded(expanded===i?-1:i)}><span className="episode-number">S0{i+1}</span><span className="episode-main"><small>{r.date}</small><b>{r.company}</b><em>{r.role}</em></span><FaChevronRight className="episode-arrow"/></button><AnimatePresence>{expanded===i&&<motion.ul initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{r.items.map(x=><li key={x}>{x}</li>)}</motion.ul>}</AnimatePresence></motion.article>)}</div></section>
 <section className="finale"><p className="eyebrow">THE NEXT CHAPTER</p><h2>TO BE<br/><span>CONTINUED...</span></h2><p>Thanks for watching my story. The best work is still ahead.</p><a href="#contact">LET'S BUILD SOMETHING GREAT <FaArrowRight/></a></section>
 <section id="contact" className="contact-section"><p className="eyebrow">SEASON FINALE? NOT YET.</p><h2>Let's make the<br/><i>next big thing.</i></h2><p>Open to conversations, collaborations and meaningful mobile engineering opportunities.</p><div className="contact-links"><a href="mailto:hariharana0110@gmail.com"><FaEnvelope/> Email me</a><a href="https://linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noreferrer"><FaLinkedin/> LinkedIn</a><a href="https://github.com/Hariharan09" target="_blank" rel="noreferrer"><FaGithub/> GitHub</a></div></section>
 </main><footer className="stream-footer"><a className="brand" href="#home">HARI<span>FLIX</span></a><span>MADE WITH PASSION BY HARIHARAN A</span><span>© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span></footer>
 </div>
}
export default App;