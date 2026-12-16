import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaArrowDown, FaDownload } from "react-icons/fa";
import heroBg from "../assets/Images/hero-bg.jpg";
import devAvatar from "../assets/Images/devAvatar.avif";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-cover bg-center px-6 pb-16 pt-28 text-white"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="absolute inset-0 bg-slate-950/85" />
      <div className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
      <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.25fr_0.75fr]">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          className="text-center md:text-left"
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Senior React Native Developer · 5+ years
          </p>
          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Building mobile
            <span className="block text-emerald-400">experiences that scale.</span>
          </h1>
          <h2 className="mt-6 min-h-9 text-xl font-medium text-slate-300 sm:text-2xl">
            <Typewriter
              words={[
                "React Native & TypeScript",
                "Fintech · OTT · Enterprise SaaS",
                "Performance · Architecture · Delivery"
              ]}
              loop
              cursor
              typeSpeed={55}
              deleteSpeed={30}
              delaySpeed={1400}
            />
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:mx-0">
            I’m Hariharan A, a mobile engineer focused on reliable cross-platform
            applications, secure payment journeys, streaming experiences and
            reusable architecture for iOS and Android.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300">
              Explore my work <FaArrowDown />
            </a>
            <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-300">
              Get in touch
            </a>
          </div>

          <div className="mt-9 flex justify-center gap-5 text-2xl text-slate-300 md:justify-start">
            <a aria-label="GitHub" href="https://github.com/Hariharan09" target="_blank" rel="noopener noreferrer" className="transition hover:text-emerald-300"><FaGithub /></a>
            <a aria-label="LinkedIn" href="https://linkedin.com/in/hariharan-a-aa0b60141/" target="_blank" rel="noopener noreferrer" className="transition hover:text-emerald-300"><FaLinkedin /></a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-emerald-950/40 backdrop-blur-xl">
            <div className="rounded-[1.5rem] border border-emerald-300/20 bg-slate-900/80 p-7 text-center">
              <img src={devAvatar} alt="Illustrated avatar representing Hariharan" className="mx-auto h-48 w-48 rounded-full border-4 border-emerald-400/70 object-cover shadow-xl shadow-emerald-900/40" />
              <p className="mt-6 text-2xl font-bold">Hariharan A</p>
              <p className="mt-2 text-sm text-slate-400">React Native · TypeScript · Mobile Architecture</p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-left">
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-2xl font-bold text-emerald-300">5+</p>
                  <p className="text-xs text-slate-400">Years experience</p>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-2xl font-bold text-emerald-300">100K+</p>
                  <p className="text-xs text-slate-400">Users reached</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
