import { motion } from "framer-motion";

const roles = [
  {
    company: "Xevyte",
    role: "Senior Software Engineer (React Native)",
    period: "Apr 2025 – Apr 2026",
    points: [
      "Delivered PCI-compliant international money-transfer flows across multiple countries using React Hook Form, Zod and CMS-driven validation; reduced form-related bugs by approximately 40%.",
      "Implemented AES-encrypted WebView payment redirection for cross-border transaction processing, with zero reported security incidents after launch.",
      "Built reusable components across 12+ feature screens, reducing code duplication by approximately 35%.",
      "Implemented offline caching that improved perceived performance by approximately 50% in low-network regions."
    ]
  },
  {
    company: "Freelance",
    role: "Independent React Native Developer",
    period: "Oct 2024 – Mar 2025",
    points: [
      "Delivered three React Native applications end-to-end, including a field-service tracking application and an e-commerce prototype.",
      "Worked on React Native New Architecture and Expo SDK upgrades."
    ]
  },
  {
    company: "Quickplay Media",
    role: "React Native Developer",
    period: "Apr 2024 – Aug 2024",
    points: [
      "Worked on Quickplay SDK-powered live TV, video-on-demand and offline-download experiences serving 100,000+ users.",
      "Reduced app-entry drop-off by approximately 25% through deep linking and anonymous-session handling.",
      "Optimized seek-slider debounce behavior, reducing seek-related playback errors by approximately 60%."
    ]
  },
  {
    company: "Leora Infotech Pvt Ltd",
    role: "React Native Developer",
    period: "Feb 2021 – Feb 2024",
    points: [
      "Integrated 20+ REST APIs and contributed to applications maintaining approximately 99.5% API success and 99%+ crash-free rates.",
      "Built Redux-Saga-based role-driven administration workflows, reducing manual admin tasks by approximately 30%.",
      "Improved issue resolution by approximately 40% through structured error handling and logging.",
      "Delivered HRMS and ticket-management applications for 5+ enterprise clients, supporting 10,000+ end users."
    ]
  }
];

const Experience = () => (
  <section id="experience" className="bg-slate-950 px-6 py-24 text-white">
    <div className="mx-auto max-w-6xl">
      <div className="mb-14 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Career journey</p>
        <h2 className="text-4xl font-black sm:text-5xl">Experience & <span className="text-emerald-400">impact.</span></h2>
        <p className="mt-5 leading-8 text-slate-400">Selected roles and outcomes across fintech, OTT streaming and enterprise applications.</p>
      </div>
      <div className="relative ml-2 border-l border-emerald-400/30 pl-7 sm:ml-4 sm:pl-10">
        {roles.map((role, index) => (
          <motion.article key={role.company} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="relative mb-10 rounded-3xl border border-white/10 bg-white/[0.035] p-6 last:mb-0 sm:p-8">
            <span className="absolute -left-[2.18rem] top-8 h-3.5 w-3.5 rounded-full border-2 border-slate-950 bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,.65)] sm:-left-[2.68rem]" />
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <h3 className="text-2xl font-bold">{role.company}</h3>
                <p className="mt-1 text-emerald-300">{role.role}</p>
              </div>
              <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-400">{role.period}</span>
            </div>
            <ul className="mt-6 space-y-3">
              {role.points.map(point => <li key={point} className="flex gap-3 leading-7 text-slate-300"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />{point}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
