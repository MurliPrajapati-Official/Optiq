import { motion } from 'motion/react';

const servicesList = [
  { id: "S-01", name: "Technical Maintenance", spec: "Server updates, plugin management, and security patches handled on a strict schedule.", frequency: "Weekly" },
  { id: "S-02", name: "Content Operations", spec: "Menu updates, product catalog syncs, and team roster adjustments without developer tickets.", frequency: "On-Demand" },
  { id: "S-03", name: "Performance Audits", spec: "Core Web Vitals monitoring, image optimization, and code minification to maintain 95+ scores.", frequency: "Daily" },
  { id: "S-04", name: "Disaster Recovery", spec: "Hourly isolated backups with guaranteed 15-minute restoration operational SLAs.", frequency: "Continuous" },
  { id: "S-05", name: "Local Listing Sync", spec: "Google Business and localized directory synchronization to ensure absolute data parity.", frequency: "Continuous" },
];

export default function Services() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-24 md:w-2/3">
        <h1 className="text-5xl md:text-[56px] font-display italic font-light text-optiq-ink leading-tight mb-6">Service Ledger</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-optiq-muted">Operational Capabilities / Ref 003</p>
      </div>

      <div className="bg-[#111111] text-[#F5F2EC] p-8 md:p-12 mb-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-[#F5F2EC]/20 pb-6">
          <h2 className="text-2xl font-serif">Service Level Agreement (SLA) Matrix</h2>
          <span className="text-xs md:text-sm font-mono tracking-widest text-optiq-success uppercase mt-4 md:mt-0 px-3 py-1 border border-optiq-success">Strict Enforcement Active</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 font-mono text-base">
          <div>
             <span className="opacity-50 uppercase tracking-widest block mb-2">Priority 1 (Critical)</span>
             <p className="leading-relaxed mb-4">Complete site outage, security breach, or fatal transaction error.</p>
             <div className="border border-[#F5F2EC]/20 px-4 py-3 flex justify-between">
                <span>Response Time</span>
                <span className="font-bold text-optiq-success">&lt; 15 Minutes</span>
             </div>
          </div>
          <div>
             <span className="opacity-50 uppercase tracking-widest block mb-2">Priority 2 (High)</span>
             <p className="leading-relaxed mb-4">Core functionality degraded (e.g., failed form submissions, degraded API).</p>
             <div className="border border-[#F5F2EC]/20 px-4 py-3 flex justify-between">
                <span>Response Time</span>
                <span className="font-bold text-[#F5F2EC]">&lt; 2 Hours</span>
             </div>
          </div>
          <div>
             <span className="opacity-50 uppercase tracking-widest block mb-2">Priority 3 (Standard)</span>
             <p className="leading-relaxed mb-4">Content updates, minor styling adjustments, or scheduled publishing.</p>
             <div className="border border-[#F5F2EC]/20 px-4 py-3 flex justify-between">
                <span>Response Time</span>
                <span className="font-bold text-[#F5F2EC]">Same Business Day</span>
             </div>
          </div>
        </div>
      </div>

      <div className="border-t border-optiq-ink">
        <div className="grid grid-cols-12 py-4 border-b border-optiq-border text-xs font-bold tracking-widest uppercase text-optiq-muted sticky top-24 bg-optiq-bg z-10 hidden md:grid">
          <div className="col-span-2">Identifier</div>
          <div className="col-span-3">Operation</div>
          <div className="col-span-5">Specification</div>
          <div className="col-span-2 text-right">Frequency</div>
        </div>

        {servicesList.map((service, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            key={service.id} 
            className="grid grid-cols-1 md:grid-cols-12 py-8 border-b border-optiq-border gap-y-4 md:gap-y-0 group hover:bg-optiq-surface transition-colors"
          >
            <div className="col-span-2 font-mono text-base text-optiq-muted md:pt-1">{service.id}</div>
            <div className="col-span-3 text-lg font-serif text-optiq-ink">{service.name}</div>
            <div className="col-span-5 text-base text-optiq-ink leading-relaxed prose-sm md:pr-12">{service.spec}</div>
            <div className="col-span-2 font-mono text-xs md:text-sm text-optiq-success md:text-right md:pt-1">{service.frequency}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
