import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaArrowUpRightFromSquare, FaChevronDown } from "react-icons/fa6";
import projectBg from "../assets/Images/projects-bg.png";

const projects = [
  {
    title: "MoMo Fintech Mobile",
    eyebrow: "FINTECH · PROFESSIONAL EXPERIENCE",
    description: "Contributed to a mobile money application, developing feature screens and implementing product specifications for a secure financial experience.",
    detail: "Selected work: cross-border payment journeys, form validation, secure WebView redirection and reusable feature components. Contributions are described at feature level; this is not a claim of sole product ownership.",
    tags: ["React Native", "Secure payments", "React Hook Form", "Zod"],
    tone: "from-emerald-400/25 via-teal-950 to-slate-950",
    mark: "MoMo",
    github: null
  },
  {
    title: "Live TV & Streaming",
    eyebrow: "OTT · PROFESSIONAL EXPERIENCE",
    description: "Worked on Quickplay SDK-powered live TV, video-on-demand and offline-download experiences for an application serving 100,000+ users.",
    detail: "Focused on deep linking, anonymous-session handling and playback seek behavior. Resume-reported outcomes include around 25% lower app-entry drop-off and 60% fewer seek-related playback errors.",
    tags: ["React Native", "Quickplay SDK", "Deep linking", "Playback"],
    tone: "from-fuchsia-400/20 via-indigo-950 to-slate-950",
    mark: "PLAY",
    github: null
  },
  {
    title: "Enterprise HRMS & Ticketing",
    eyebrow: "ENTERPRISE · PROFESSIONAL EXPERIENCE",
    description: "Delivered HRMS and ticket-management applications for enterprise clients, supporting more than 10,000 end users.",
    detail: "Work included REST API integration, role-based administration workflows, structured error handling and logging across multiple client applications.",
    tags: ["React Native", "Redux-Saga", "REST APIs", "Enterprise"],
    tone: "from-sky-400/20 via-blue-950 to-slate-950",
    mark: "WORK",
    github: null
  },
  {
    title: "PharmacyDemo",
    eyebrow: "PERSONAL BUILD · GITHUB",
    description: "A React Native pharmacy shopping concept with medicine discovery, product browsing and cart-oriented mobile flows.",
    detail: "An independent project demonstrating mobile UI composition and state-driven shopping interactions.",
    tags: ["React Native", "Redux Toolkit", "Mobile UI"],
    tone: "from-lime-400/20 via-green-950 to-slate-950",
    mark: "RX",
    github: "https://github.com/Hariharan09/PharmacyDemo"
  },
  {
    title: "PickYours",
    eyebrow: "PERSONAL BUILD · GITHUB",
    description: "A mobile marketplace concept focused on browsing listings and clear, simple user interactions.",
    detail: "An independent project exploring marketplace-style screens and user experience patterns.",
    tags: ["React Native", "Marketplace", "UI / UX"],
    tone: "from-amber-400/20 via-orange-950 to-slate-950",
    mark: "PICK",
    github: "https://github.com/Hariharan09/PickYours"
  }
];

const Projects = () => {
  const [expanded, setExpanded] = useState(null);
  return (
    <section id="projects" className="relative overflow-hidden bg-cover bg-center px-6 py-24 text-white" style={{ backgroundImage: `linear-gradient(rgba(8,9,13,.96), rgba(8,9,13,.98)), url(${projectBg})` }}>
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.35em] text-emerald-300">Continue exploring</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Featured <span className="text-emerald-400">work.</span></h2>
          <p className="mt-5 leading-8 text-slate-400">A few chapters from fintech, streaming and enterprise mobile development — alongside personal builds.</p>
        </div>
        <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-8 [scrollbar-width:thin] [scrollbar-color:#10b981_#111827]">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .07 }} whileHover={{ y: -7, scale: 1.015 }} className="group w-[82vw] max-w-[360px] shrink-0 snap-start overflow-hidden rounded-xl border border-white/10 bg-[#12141b] shadow-xl shadow-black/30 transition-colors hover:border-emerald-300/40 sm:w-[340px]">
              <button type="button" onClick={() => setExpanded(expanded === index ? null : index)} aria-expanded={expanded === index} className={`relative flex h-48 w-full items-end overflow-hidden bg-gradient-to-br ${project.tone} p-6 text-left`}>
                <span className="absolute -right-3 -top-12 text-[8rem] font-black tracking-tighter text-white/[.07] transition duration-500 group-hover:scale-110">{project.mark}</span>
                <span className="relative z-10 text-4xl font-black tracking-tight text-white/90">{project.mark}</span>
                <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-black/30 p-2 text-white transition group-hover:bg-emerald-400 group-hover:text-slate-950"><FaChevronDown className={`transition-transform ${expanded === index ? "rotate-180" : ""}`} /></span>
              </button>
              <div className="p-6">
                <p className="text-[10px] font-bold tracking-[.2em] text-emerald-300">{project.eyebrow}</p>
                <h3 className="mt-3 text-xl font-bold">{project.title}</h3>
                <p className="mt-3 min-h-[88px] text-sm leading-6 text-slate-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/[.04] px-2.5 py-1 text-[11px] text-slate-300">{tag}</span>)}</div>
                <AnimatePresence>
                  {expanded === index && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden"><p className="mt-5 border-t border-white/10 pt-4 text-sm leading-6 text-slate-300">{project.detail}</p></motion.div>}
                </AnimatePresence>
                <div className="mt-6 flex min-h-9 items-center gap-3">
                  {project.github ? <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-white"><FaGithub /> View source <FaArrowUpRightFromSquare className="text-xs" /></a> : <span className="text-xs text-slate-500">Professional contribution · case study</span>}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-2 text-xs text-slate-500">Swipe or scroll horizontally to explore all featured work.</p>
      </div>
    </section>
  );
};

export default Projects;