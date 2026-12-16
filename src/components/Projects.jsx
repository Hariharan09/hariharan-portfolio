import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import projectBg from "../assets/Images/projects-bg.png";

const projects = [
  {
    title: "PharmacyDemo",
    type: "React Native · Redux Toolkit",
    description: "A mobile pharmacy experience for searching medicines, browsing products and managing a cart through a streamlined shopping flow.",
    github: "https://github.com/Hariharan09/PharmacyDemo",
    live: null,
    tags: ["React Native", "Redux Toolkit", "Mobile UI"]
  },
  {
    title: "PickYours",
    type: "React Native · Marketplace",
    description: "A mobile marketplace concept focused on browsing and managing listings, with an emphasis on clear interactions and a smooth user experience.",
    github: "https://github.com/Hariharan09/PickYours",
    live: null,
    tags: ["React Native", "Marketplace", "UI / UX"]
  }
];

const Projects = () => (
  <section id="projects" className="relative overflow-hidden bg-cover bg-center px-6 py-24 text-white" style={{ backgroundImage: `linear-gradient(rgba(2,6,23,.94), rgba(2,6,23,.97)), url(${projectBg})` }}>
    <div className="relative z-10 mx-auto max-w-6xl">
      <div className="mb-14 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Selected builds</p>
        <h2 className="text-4xl font-black sm:text-5xl">Projects & <span className="text-emerald-400">experiments.</span></h2>
        <p className="mt-5 leading-8 text-slate-400">A selection of personal builds. Professional product experience is outlined in the career section above.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-emerald-300/40">
            <div className="flex h-48 items-center justify-center bg-gradient-to-br from-emerald-400/15 via-cyan-400/5 to-slate-900">
              <span className="text-5xl font-black tracking-tight text-emerald-200/80">{project.title}</span>
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">{project.type}</p>
              <h3 className="mt-3 text-2xl font-bold">{project.title}</h3>
              <p className="mt-3 min-h-20 leading-7 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map(tag => <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{tag}</span>)}
              </div>
              <div className="mt-7 flex gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 px-4 py-2 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-300 hover:text-slate-950"><FaGithub /> View code</a>
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200"><FaExternalLinkAlt /> Live demo</a>}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
