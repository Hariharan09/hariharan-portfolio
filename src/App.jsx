import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import portrait from "./assets/Images/hariharan-profile.jpg";

function ProfileGate({ onEnter }) {
  return (
    <motion.div
      className="fixed inset-0 z-[2000] flex min-h-screen items-center justify-center bg-[#08090d] px-6 text-white"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: 0.55 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,.12),transparent_55%)]" />
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[.45em] text-emerald-400">A portfolio experience</p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Who’s watching?</h1>
        <button onClick={onEnter} className="group mx-auto mt-12 block text-center" aria-label="Enter Hariharan's portfolio">
          <span className="relative mx-auto block h-36 w-36 overflow-hidden rounded-xl border-2 border-transparent transition duration-300 group-hover:scale-105 group-hover:border-white sm:h-44 sm:w-44">
            <img src={portrait} alt="Hariharan A" className="h-full w-full object-cover object-top" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
          </span>
          <span className="mt-5 block text-lg text-slate-300 transition group-hover:text-white">Hariharan</span>
        </button>
        <button onClick={onEnter} className="mt-12 border border-white/35 px-7 py-3 text-xs font-semibold uppercase tracking-[.22em] text-slate-300 transition hover:border-emerald-400 hover:text-emerald-300">Enter portfolio</button>
      </div>
      <p className="absolute bottom-6 text-[10px] uppercase tracking-[.25em] text-slate-600">Built with curiosity · Powered by React Native</p>
    </motion.div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);
  return (
    <div className="min-h-screen scroll-smooth overflow-hidden bg-[#08090d] text-white selection:bg-emerald-400 selection:text-slate-950">
      <AnimatePresence>{!entered && <ProfileGate onEnter={() => setEntered(true)} />}</AnimatePresence>
      <Navbar />
      <main>
        <Hero />
        <div className="relative z-10 -mt-8 h-10 bg-gradient-to-b from-transparent to-[#08090d]" />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <section className="relative overflow-hidden bg-[#08090d] px-6 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-[.4em] text-emerald-400">The story continues</p>
          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">More chapters. <span className="text-emerald-400">More impact.</span></h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">Always learning, building and looking for the next meaningful problem to solve.</p>
          <a href="#contact" className="mt-8 inline-flex rounded-full border border-emerald-400/50 px-7 py-3 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-400 hover:text-slate-950">Let’s build what’s next</a>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;