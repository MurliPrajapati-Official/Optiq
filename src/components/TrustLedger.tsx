import { motion } from 'motion/react';

const outcomes = [
  { label: "Response & Execution SLA", value: "Under 2 Hours" },
  { label: "Active Managed Accounts", value: "45 Clients" },
  { label: "System Status", value: "100% Uptime This Month" },
];

const maintenanceLog = [
  { time: "3 hrs ago", action: "Content update for Metro Grill" },
  { time: "1 day ago", action: "Registration forms optimized for Academy" },
  { time: "2 days ago", action: "Contact API pathways audited" },
  { time: "2 days ago", action: "Opening hours synchronized on Google Maps" },
  { time: "3 days ago", action: "Daily security scans verified" },
  { time: "4 days ago", action: "Performance optimization completed" },
];

export default function TrustLedger() {
  return (
    <section className="flex flex-col w-full h-full justify-between gap-12 mt-12 md:mt-24">
      {/* Stewardship Overview Board */}
      <div className="bg-white border border-black/5 rounded-3xl p-8 md:p-10 shadow-level-1 flex-1 flex flex-col justify-between text-slate-gray">
        <div>
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-black/10">
            <span className="text-[14px] uppercase tracking-wider font-semibold text-slate-gray">Performance Metrics</span>
          </div>

          <div className="space-y-8 mb-12">
            {outcomes.map((item, idx) => (
              <div key={idx} className="pb-4 border-b border-black/5">
                <div className="text-[13px] uppercase tracking-wider font-semibold text-slate-gray mb-2">{item.label}</div>
                <div className="text-xl sm:text-2xl font-semibold text-ink-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[14px] text-slate-gray bg-canvas-cream inline-block px-4 py-2 rounded-full font-semibold">
            All updates are managed by senior directors.
          </div>
        </div>
      </div>

      {/* Recent Activity Log */}
      <div className="flex flex-col flex-1 px-4 md:px-0 text-slate-gray">
        <div className="flex items-center eyebrow text-slate-gray mb-6">
          <span className="eyebrow-dot">•</span> RECENT UPDATES LOG
        </div>
        <div className="space-y-0 border-t border-black/10">
          {maintenanceLog.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex justify-between items-center py-4 border-b border-black/5 group"
            >
              <div className="flex flex-col pr-4">
                <span className="text-[15px] text-slate-gray transition-colors group-hover:text-optiq-gold">
                  {log.action}
                </span>
              </div>
              <span className="text-[13px] text-slate-gray shrink-0 text-right">
                {log.time}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
