import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = ["About", "Skills", "Experience", "Projects", "Contact"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header initial={{ y: -70 }} animate={{ y: 0 }} transition={{ duration: .55 }} className={`fixed inset-x-0 top-0 z-[999] border-b transition-all duration-300 ${scrolled ? "border-white/10 bg-slate-950/85 shadow-lg shadow-black/10 backdrop-blur-xl" : "border-transparent bg-slate-950/20"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#hero" onClick={() => setMenuOpen(false)} className="text-2xl font-black tracking-tight text-white">HARI<span className="text-emerald-400">.dev</span></a>
        <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} className="rounded-lg border border-white/10 p-2 text-xl text-white md:hidden" onClick={() => setMenuOpen(value => !value)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <ul className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          {navLinks.map(link => <li key={link}><a href={`#${link.toLowerCase()}`} className="transition hover:text-emerald-300">{link}</a></li>)}
        </ul>
        <AnimatePresence>
          {menuOpen && (
            <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="absolute left-4 right-4 top-[4.5rem] flex flex-col gap-1 rounded-2xl border border-white/10 bg-slate-950/95 p-3 shadow-2xl backdrop-blur-xl md:hidden">
              {navLinks.map(link => <li key={link}><a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-slate-200 transition hover:bg-white/5 hover:text-emerald-300">{link}</a></li>)}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;
