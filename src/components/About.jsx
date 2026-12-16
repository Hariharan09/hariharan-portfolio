import { motion } from "framer-motion";
import ParticlesBackground from "./ParticlesBg";
import aboutBg from "../assets/Images/about-bg.jpeg";

const highlights = [
  ["Fintech", "Secure international payment and money-transfer journeys"],
  ["OTT streaming", "Live TV, video-on-demand and offline playback experiences"],
  ["Enterprise SaaS", "HRMS and ticket-management workflows for business teams"]
];

const About = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-slate-900 px-6 py-24 text-white" style={{ backgroundImage: `linear-gradient(110deg, rgba(2,6,23,.97), rgba(15,23,42,.94)), url(${aboutBg})` }}>
      <ParticlesBackground />
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">A little about me</p>
          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">Engineering thoughtful <span className="text-emerald-400">mobile experiences.</span></h2>
        </div>
        <div className="grid items-start gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .65 }} className="rounded-3xl border border-white/10 bg-white/[0.05] p-8 backdrop-blur-xl sm:p-10">
            <p className="text-lg leading-8 text-slate-300">
              I’m <span className="font-semibold text-white">Hariharan A</span>, a Senior React Native Developer with <span className="font-semibold text-emerald-300">5+ years of experience</span> building cross-platform iOS and Android applications across fintech, OTT streaming and enterprise SaaS.
            </p>
            <p className="mt-5 leading-8 text-slate-300">
              I enjoy turning complex product requirements into reliable mobile experiences — from secure payment flows and API integrations to playback optimization, offline support and reusable component systems.
            </p>
            <p className="mt-5 leading-8 text-slate-300">
              I work across the feature lifecycle: understanding requirements, building accessible interfaces, integrating services, debugging production issues, collaborating with teams and supporting app releases.
            </p>
          </motion.div>
          <div className="grid gap-4">
            {highlights.map(([title, description], index) => (
              <motion.div key={title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }} className="rounded-2xl border border-white/10 bg-slate-950/60 p-6">
                <p className="text-lg font-bold text-emerald-300">{title}</p>
                <p className="mt-2 leading-7 text-slate-400">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
