import { motion } from "framer-motion";
import ParticlesBackground from "./ParticlesBg";
import skillsImage from "../assets/Images/skills-bg.png";

const skillGroups = [
  { title: "Mobile development", skills: ["React Native", "JavaScript (ES6+)", "TypeScript", "Expo", "iOS & Android", "React Navigation"] },
  { title: "Architecture & state", skills: ["Redux Toolkit", "Redux-Saga", "Component-driven architecture", "Fabric", "TurboModules"] },
  { title: "Forms & integrations", skills: ["React Hook Form", "Zod", "REST APIs", "Firebase", "Deep Linking", "Quickplay SDK", "Secure WebView", "CodePush"] },
  { title: "Quality & delivery", skills: ["Offline caching", "Performance optimization", "Error handling & logging", "Git", "CI/CD", "App Store & Play Store releases", "Agile / Scrum"] }
];

const Skills = () => (
  <section id="skills" className="relative overflow-hidden bg-cover bg-center px-6 py-24 text-white" style={{ backgroundImage: `linear-gradient(rgba(2,6,23,.94), rgba(2,6,23,.97)), url(${skillsImage})` }}>
    <ParticlesBackground />
    <div className="relative z-10 mx-auto max-w-6xl">
      <div className="mb-14 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Technical toolkit</p>
        <h2 className="text-4xl font-black sm:text-5xl">Tools I use to <span className="text-emerald-400">build and ship.</span></h2>
        <p className="mt-5 leading-8 text-slate-400">A practical mix of mobile engineering, application architecture, integrations and production delivery.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, index) => (
          <motion.div key={group.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="rounded-3xl border border-white/10 bg-white/[0.05] p-7 backdrop-blur-xl">
            <h3 className="mb-5 text-xl font-bold text-white">{group.title}</h3>
            <div className="flex flex-wrap gap-2.5">
              {group.skills.map(skill => <span key={skill} className="rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-3.5 py-2 text-sm text-emerald-100 transition hover:border-emerald-300/60 hover:bg-emerald-300/15">{skill}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
