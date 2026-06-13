import { motion } from 'motion/react';

const cases = [
  { id: "FILE_42", client: "Regional Restaurant Group", sector: "Hospitality", metric: "100% Uptime", detail: "Orchestrated POS synchronization with web order platforms preventing $14k/mo in rush-hour drop-offs." },
  { id: "FILE_88", client: "Private Preparatory Academy", sector: "Education", metric: "40% Support Ticket Drop", detail: "Centralized admissions routing and automated parental communications board. Removed manual data entry." },
  { id: "FILE_19", client: "B2B SaaS Provider", sector: "Technology", metric: "Same-day Deployments", detail: "Implemented headless content architecture allowing marketing to bypass engineering for landing page launches." },
];

export default function Work() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-24 flex flex-col md:flex-row md:justify-between md:items-end border-b border-optiq-border pb-10">
        <div>
          <h1 className="text-5xl md:text-[56px] font-display italic font-light text-optiq-ink leading-tight mb-6">Execution Records</h1>
          <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-optiq-muted">Evidence Files / Ref 004</p>
        </div>
        <div className="text-xs md:text-sm font-mono text-optiq-ink mt-8 md:mt-0 text-right">
          Total Recorded Actions: <span className="font-bold">4,821</span>
        </div>
      </div>

      <div className="mb-20 grid grid-cols-1 md:grid-cols-4 border border-optiq-border bg-optiq-surface">
        <div className="col-span-1 md:col-span-4 border-b border-optiq-border p-4 bg-optiq-bg/50">
          <span className="text-xs font-mono uppercase tracking-widest text-optiq-muted">System-Wide Verification</span>
        </div>
        <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-optiq-border text-center">
           <span className="block text-3xl font-display text-optiq-ink mb-2">Zero</span>
           <span className="text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted">Data Breaches</span>
        </div>
        <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-optiq-border text-center">
           <span className="block text-3xl font-display text-optiq-ink mb-2">100%</span>
           <span className="text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted">SLA Compliance</span>
        </div>
        <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-optiq-border text-center">
           <span className="block text-3xl font-display text-optiq-ink mb-2">15m</span>
           <span className="text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted">Max Response Time</span>
        </div>
        <div className="p-6 md:p-8 text-center bg-[#111111] text-[#F5F2EC] flex flex-col justify-center">
           <span className="block text-base md:text-lg font-mono mb-2 uppercase">Status</span>
           <span className="text-xs uppercase tracking-[0.2em] font-bold text-optiq-success">All Clear</span>
        </div>
      </div>

      <div className="space-y-12">
        {cases.map((c, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            key={c.id}
            className="flex flex-col md:flex-row border border-optiq-border bg-optiq-surface p-1 relative"
          >
            {/* Folder Tab Metaphor */}
            <div className="hidden md:flex w-16 bg-optiq-bg border-r border-optiq-border items-center justify-center relative">
               <span className="-rotate-90 whitespace-nowrap text-xs md:text-sm font-mono text-optiq-muted tracking-widest">{c.id}</span>
            </div>
            
            <div className="flex-1 p-8 md:p-12">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h3 className="text-2xl font-serif text-optiq-ink mb-2">{c.client}</h3>
                  <span className="text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted">Sector: {c.sector}</span>
                </div>
                <div className="px-3 py-1 border border-optiq-ink text-xs md:text-sm font-mono whitespace-nowrap">
                  Outcome: {c.metric}
                </div>
              </div>
              <p className="text-base md:text-lg text-optiq-ink max-w-[600px] leading-relaxed">
                <strong className="font-bold text-xs md:text-sm tracking-widest uppercase block mb-2 text-optiq-muted">Operation Log</strong>
                {c.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
