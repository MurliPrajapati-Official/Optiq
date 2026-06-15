import { motion } from 'motion/react';
import AnimatedContent from "../components/AnimatedContent";

const metrics = [
  { value: "45+", label: "Active Portals", desc: "Under continuous management and operational audit." },
  { value: "99.99%", label: "Uptime Maintained", desc: "For all custom software and web applications." },
  { value: "< 4 Hours", label: "Average Response Time", desc: "Guaranteed SLA for urgent content and portal updates." },
  { value: "35%+", label: "Avg. Growth Boost", desc: "Increase in business efficiency post-centralization." }
];

const cases = [
  { 
    client: "Regional Restaurant Group", 
    sector: "Restaurants & Hospitality", 
    metric: "Online Order & Price Match",
    challenge: "Their online ordering pricing was disconnected from the physical register, causing order failures, guest frustration, and revenue loss during high-volume dinner rushes.",
    solution: "Developed a secure middleware integration linking their in-house POS register with their online ordering systems to auto-synchronize menus, prices, and availability in real time.",
    outcome: "Achieved 100% price parity across all digital menus, eliminated rejected orders due to pricing mismatches, and boosted order volume by 35% during peak hours."
  },
  { 
    client: "Private Preparatory Academy", 
    sector: "Education & Academics", 
    metric: "Admissions & Forms Support",
    challenge: "Their legacy registration forms and admissions portal crashed regularly during fall enrollment. PDF links failed on mobile devices, causing parent frustration.",
    solution: "Rebuilt the entire registration workflow on a serverless stack, optimizing application forms for fast mobile load times and caching documents via a global CDN.",
    outcome: "Reduced form submission errors to zero, achieved sub-second mobile page loads, and saved the school administration 40 hours of manual data-entry time per cycle."
  },
  { 
    client: "Headless Software Startup", 
    sector: "Technology & SaaS", 
    metric: "Announcement Posting Control",
    challenge: "The marketing team was blocked by development queues. Publishing campaign announcements and landing pages required code commits, slowing growth.",
    solution: "Implemented a headless CMS structure with customized templates, allowing the marketing team to safely edit and publish content without developer intervention.",
    outcome: "Reduced campaign launch times from weeks to minutes, saved 15+ developer hours per week, and eliminated the announcement posting bottleneck."
  },
];

const testimonials = [
  {
    quote: "Optiq Solutions completely transformed how we manage our digital presence. Their daily auditing has saved us from critical downtime multiple times.",
    author: "Operations Director",
    company: "Regional Restaurant Group"
  },
  {
    quote: "The admissions portal transition was seamless. Parents found the new forms easy to use, and our staff saved hours of manual data input.",
    author: "Head of Admissions",
    company: "Preparatory Academy"
  },
  {
    quote: "With Optiq, we no longer wait for developers to make minor announcements. Our marketing velocity has tripled.",
    author: "VP of Marketing",
    company: "Tech Startup"
  }
];

export default function Work() {
  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end border-b border-black/10 pb-10">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">Our Work</h1>
          <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray">• Proven Impact & Metrics</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {metrics.map((metric, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            key={metric.label}
            className="bg-white border border-black/5 rounded-2xl p-6 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300"
          >
            <div className="text-3xl sm:text-4xl font-semibold text-optiq-gold mb-2 font-mono">{metric.value}</div>
            <div className="text-xs uppercase tracking-wider font-bold text-ink-black mb-2">{metric.label}</div>
            <p className="text-xs sm:text-sm text-slate-gray leading-relaxed">{metric.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Case Studies Section */}
      <h2 className="text-xl sm:text-2xl font-semibold text-ink-black uppercase mb-10 tracking-tight border-b border-black/5 pb-4">
        Case Studies
      </h2>
      <div className="grid grid-cols-1 gap-12 mb-28">
        {cases.map((c, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            key={c.client}
            className="flex flex-col bg-white border border-black/5 rounded-3xl p-8 sm:p-10 shadow-level-1 relative hover:shadow-level-2 transition-shadow duration-300"
          >
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 mb-8">
              <div>
                <h3 className="text-2xl font-semibold text-ink-black uppercase mb-2">{c.client}</h3>
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-gray bg-canvas-cream px-3 py-1 rounded-full inline-block">Sector: {c.sector}</span>
              </div>
              <div className="px-4 py-1.5 border border-black/10 rounded-full text-slate-gray font-semibold text-xs sm:text-sm font-mono whitespace-nowrap self-start bg-lifted-cream">
                Focus: <span className="text-ink-black font-bold">{c.metric}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm sm:text-[15px] text-slate-gray">
              <div className="border-l-2 border-optiq-gold pl-4">
                <span className="text-xs uppercase tracking-wider font-bold text-ink-black block mb-2">The Challenge</span>
                <p className="leading-relaxed">{c.challenge}</p>
              </div>
              <div className="border-l-2 border-optiq-gold pl-4">
                <span className="text-xs uppercase tracking-wider font-bold text-ink-black block mb-2">The Solution</span>
                <p className="leading-relaxed">{c.solution}</p>
              </div>
              <div className="border-l-2 border-optiq-gold pl-4">
                <span className="text-xs uppercase tracking-wider font-bold text-ink-black block mb-2">The Outcome</span>
                <p className="leading-relaxed text-ink-black font-medium">{c.outcome}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Testimonials Section */}
      <h2 className="text-xl sm:text-2xl font-semibold text-ink-black uppercase mb-10 tracking-tight border-b border-black/5 pb-4">
        Client Feedback
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            key={t.company}
            className="bg-white border border-black/5 rounded-2xl p-6 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300 flex flex-col justify-between"
          >
            <p className="text-sm sm:text-base text-slate-gray italic mb-6 leading-relaxed">
              "{t.quote}"
            </p>
            <div>
              <div className="text-xs uppercase tracking-wider font-bold text-ink-black">{t.author}</div>
              <div className="text-xs uppercase tracking-wider font-medium text-slate-gray">{t.company}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

