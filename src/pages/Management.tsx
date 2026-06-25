import { motion } from 'motion/react';
import AnimatedContent from "../components/AnimatedContent";

const protocols = [
  {
    title: "Backups & Retention",
    desc: "Automated snapshot captures stored redundantly across multiple cloud zones.",
    points: [
      "Daily incremental DB snapshots.",
      "Weekly complete codebase backups.",
      "30-day active retention cycle.",
      "Encrypted cold storage archiving."
    ]
  },
  {
    title: "Security & Encryption",
    desc: "Proactive scanning and data security policies running 24/7.",
    points: [
      "Enforced TLS 1.3 communication.",
      "Database-level AES-256 encryption.",
      "Daily automated vulnerability scans.",
      "Firewalls and rate-limit triggers."
    ]
  },
  {
    title: "Emergency Escalation",
    desc: "Single-point hotline communication for critical site failures.",
    points: [
      "24/7 critical incident response.",
      "Guaranteed < 1 hr triage time.",
      "Direct backup developer routing.",
      "Post-incident resolution reporting."
    ]
  }
];

export default function Management() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-24 py-24 min-h-screen overflow-x-hidden">
      <div className="mb-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center eyebrow text-slate-gray mb-4"
        >
          <span className="eyebrow-dot">•</span> OPERATIONAL SUPPORT
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-ink-black max-w-4xl leading-[1.1] uppercase">
          Stewardship & Management
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 pt-16 border-t border-black/10 mb-24">
        <AnimatedContent
          distance={100}
          direction="horizontal"
          reverse={true}
          duration={0.8}
          delay={0.1}
          className="flex flex-col justify-center"
        >
          <h2 className="text-3xl font-semibold tracking-tight text-ink-black mb-12 uppercase">Continuous Care</h2>
          <div className="space-y-12">
            <div>
              <span className="text-sm font-semibold text-optiq-gold uppercase tracking-wider block mb-3">01 / Asset Protection</span>
              <p className="text-[16px] leading-[1.6] text-slate-gray">We monitor your domain names, hosting accounts, and security setups. We consolidate your billing under our active monitoring so you never risk domain expirations or outages.</p>
            </div>
            <div>
              <span className="text-sm font-semibold text-optiq-gold uppercase tracking-wider block mb-3">02 / Content Management</span>
              <p className="text-[16px] leading-[1.6] text-slate-gray">Whenever your menus, pricing, opening hours, calendar events, or employee lists change, we update them immediately so your website always matches your physical location.</p>
            </div>
            <div>
              <span className="text-sm font-semibold text-optiq-gold uppercase tracking-wider block mb-3">03 / Direct Manager Access</span>
              <p className="text-[16px] leading-[1.6] text-slate-gray">You get direct contact to a senior manager. No portals, tickets, or developer queues. You tell us what you need, and we execute and verify the updates manually.</p>
            </div>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={100}
          direction="horizontal"
          duration={0.8}
          delay={0.1}
          className="bg-white border border-black/5 rounded-3xl p-8 sm:p-10 md:p-12 relative flex flex-col justify-between shadow-level-1 overflow-hidden text-slate-gray"
        >
          <div className="relative z-10 w-full">
            <div className="flex justify-between items-center border-b border-black/10 pb-6 mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-ink-black">Active Monitoring</span>
              <span className="w-2.5 h-2.5 rounded-full bg-optiq-gold animate-pulse"></span>
            </div>
            <ul className="space-y-6 text-[15px] sm:text-[16px] font-[450] text-slate-gray">
              <li className="flex justify-between items-center border-b border-black/5 pb-4">
                <span>Domain Protection</span> 
                <span className="text-xs font-bold uppercase tracking-wider text-ink-black bg-canvas-cream px-2.5 py-1 rounded-md">Locked</span>
              </li>
              <li className="flex justify-between items-center border-b border-black/5 pb-4">
                <span>SSL Certificate</span> 
                <span className="text-xs font-bold uppercase tracking-wider text-ink-black bg-canvas-cream px-2.5 py-1 rounded-md">TLS 1.3</span>
              </li>
              <li className="flex justify-between items-center border-b border-black/5 pb-4">
                <span>Lead Form Auditing</span> 
                <span className="text-xs font-bold uppercase tracking-wider text-ink-black bg-canvas-cream px-2.5 py-1 rounded-md">Daily Check</span>
              </li>
              <li className="flex justify-between items-center border-b border-black/5 pb-4">
                <span>Google Maps Directory Parity</span> 
                <span className="text-xs font-bold uppercase tracking-wider text-ink-black bg-canvas-cream px-2.5 py-1 rounded-md">Weekly Audit</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Off-Site Backups</span> 
                <span className="text-xs font-bold uppercase tracking-wider text-ink-black bg-canvas-cream px-2.5 py-1 rounded-md">Daily Snapshots</span>
              </li>
            </ul>
          </div>
          <div className="mt-12 sm:mt-16 text-xs uppercase tracking-wider text-slate-gray font-semibold border-t border-black/10 pt-6 relative z-10 text-center">
            All systems verified and operating under active professional management.
          </div>
        </AnimatedContent>
      </div>

      {/* Technical Protocols Section */}
      <div className="pt-16 border-t border-black/10">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-black mb-12 uppercase">
          Technical Protocols
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {protocols.map((proto, idx) => (
            <AnimatedContent
              key={proto.title}
              distance={40}
              direction="vertical"
              duration={0.6}
              delay={idx * 0.1}
              className="bg-white border border-black/5 rounded-2xl p-6 sm:p-8 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300"
            >
              <h3 className="text-lg font-semibold text-optiq-gold uppercase mb-3">{proto.title}</h3>
              <p className="text-xs sm:text-sm text-slate-gray leading-relaxed mb-6">{proto.desc}</p>
              
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-gray">
                {proto.points.map((pt, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-optiq-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </div>
  );
}
