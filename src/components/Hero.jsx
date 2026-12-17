import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import heroBg from "../assets/Images/hero-bg.jpg";
import portrait from "../assets/Images/hariharan-profile.jpg";

const Hero = () => (
  <section id="hero" className="relative flex min-h-[92vh] items-center overflow-hidden bg-cover bg-center px-6 pb-20 pt-28 text-white" style={{ backgroundImage: `url(${heroBg})` }}>
    <div className="absolute inset-0 bg-gradient-to-r from-[#08090d]/95 via-[#08090d]/85 to-[#08090d]/55" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-transparent to-black/25" />
    <div className="absolute -right-24 top-20 h-96 w-96 rounded-full bg-emerald-500/15 blur-[120px]" />
    <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-[1.1fr_.9fr]">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="text-center md:text-left">
        <p className="mb-5 inline-flex items-center gap-2 rounded border border-emerald-400/30 bg-black/35 px-3 py-2 text-xs font-semibold uppercase tracking-[.2em] text-emerald-300"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Featured profile · 5+ years</p>
        <h1 className="text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">Building the next <span className="block text-emerald-400">great mobile story.</span></h1>
        <h2 className="mt-6 min-h-9 text-lg font-medium text-slate-200 sm:text-2xl"><Typewriter words={["Senior React Native Developer", "Fintech · OTT · Enterprise SaaS", "TypeScript · Architecture · Delivery"]} loop cursor typeSpeed={55} deleteSpeed={28} delaySpeed={1500} /></h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:mx-0">I’m Hariharan A — I build secure, performant cross-platform experiences for iOS and Android, from payment journeys to streaming and enterprise workflows.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">
          <a href="#projects" className="inline-flex items-center gap-2 rounded bg-emerald-400 px-6 py-3 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300">Explore projects <FaArrowDown /></a>
          <a href="#contact" className="rounded border border-white/35 bg-black/20 px-6 py-3 font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300">Let’s connect</a>
        </div>
        <div className="mt-8 flex justify-center gap-5 text-2xl text-slate-300 md:justify-start">
          <a aria-label="GitHub" href="https://github.com/Hariharan09" target="_blank" rel="noopener noreferrer" className="transition hover:text-emerald-300"><FaGithub /></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noopener noreferrer" className="transition hover:text-emerald-300"><FaLinkedin /></a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .94, x: 25 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .9, delay: .12 }} className="relative mx-auto w-full max-w-[440px]">
        <div className="absolute -inset-5 rounded-[2rem] bg-emerald-400/10 blur-3xl" />
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/70 shadow-2xl shadow-black/60">
          <img src={portrait} alt="Hariharan A, Senior React Native Developer" className="aspect-[4/5] w-full object-cover object-top" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/85 to-transparent px-6 pb-6 pt-24">
            <p className="text-2xl font-black">Hariharan A</p>
            <p className="mt-1 text-sm text-slate-300">Senior React Native Developer</p>
            <div className="mt-5 flex gap-7 border-t border-white/15 pt-4">
              <div><p className="text-2xl font-black text-emerald-300">5+</p><p className="text-[11px] uppercase tracking-wider text-slate-400">Years</p></div>
              <div><p className="text-2xl font-black text-emerald-300">100K+</p><p className="text-[11px] uppercase tracking-wider text-slate-400">Users reached</p></div>
              <div><p className="text-2xl font-black text-emerald-300">99%+</p><p className="text-[11px] uppercase tracking-wider text-slate-400">Crash-free</p></div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;