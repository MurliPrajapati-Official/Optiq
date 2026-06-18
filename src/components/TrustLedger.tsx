import { motion } from 'motion/react';

const metrics = [
  { label: "Average Response Time", value: "02:11:42" },
  { label: "Active Maintenance Contracts", value: "18" },
  { label: "Tasks Completed (MTD)", value: "1,242" },
  { label: "Projects Successfully Managed", value: "84" },
];

export default function TrustLedger() {
  return (
    <section className="flex flex-col w-full">
      <div className="bg-optiq-surface border border-optiq-border/40 p-6 mb-8 w-full shadow-[0px_2px_4px_rgba(0,0,0,0.02)]">
         <div className="flex justify-between items-center mb-8">
           <span className="text-xs md:text-sm uppercase tracking-[0.2em] font-bold text-optiq-ink">Website Health Status</span>
           <span className="text-xs md:text-sm font-mono opacity-40 text-optiq-ink">ID: LX-400</span>
         </div>
         
         <div className="grid grid-cols-2 gap-y-8 gap-x-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-optiq-muted mb-2">Security</div>
              <div className="text-sm md:text-base font-bold text-optiq-success">HARDENED / SSL V3</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-optiq-muted mb-2">Performance</div>
              <div className="text-sm md:text-base font-bold text-optiq-ink">94 / 100 SPEED</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-optiq-muted mb-2">Backups</div>
              <div className="text-sm md:text-base font-bold text-optiq-ink">HOURLY SNAPSHOT</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-optiq-muted mb-2">Updates</div>
              <div className="text-sm md:text-base font-bold text-optiq-ink">STABLE BUILD</div>
            </div>
         </div>
      </div>

      <div className="flex flex-col md:mt-4">
        <div className="text-xs md:text-sm uppercase tracking-[0.2em] font-bold text-optiq-muted mb-6">Evidence / Trust Ledger</div>
        <div className="space-y-0.5 border-t border-optiq-border/50">
          {metrics.map((m, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex justify-between py-4 border-b border-optiq-border/50"
            >
              <span className="text-sm md:text-base text-optiq-ink">{m.label}</span>
              <span className="text-sm md:text-base font-mono text-optiq-ink">{m.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
