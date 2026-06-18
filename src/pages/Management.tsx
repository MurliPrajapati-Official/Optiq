import { motion } from 'motion/react';

export default function Management() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-24">
        <h1 className="text-5xl md:text-[56px] font-display italic font-light text-optiq-ink leading-tight mb-6">Management Architecture</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-optiq-muted">Infrastructure Control / Ref 002</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full border border-optiq-border bg-optiq-surface mb-24 flex flex-col md:flex-row shadow-sm"
      >
        <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-optiq-border">
          <span className="text-xs md:text-sm uppercase font-bold tracking-[0.2em] block mb-6 text-optiq-muted">Global Telemetry Status</span>
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-4xl font-display text-optiq-ink">99.98%</span>
            <span className="text-base md:text-lg font-mono text-optiq-success">▲ OPTIMAL</span>
          </div>
          <p className="text-xs text-optiq-muted font-mono mt-4">Trailing 30-Day Uptime Average</p>
        </div>
        <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-optiq-border">
          <span className="text-xs md:text-sm uppercase font-bold tracking-[0.2em] block mb-6 text-optiq-muted">Incident Response</span>
          <div className="flex items-baseline gap-4 mb-2">
            <span className="text-4xl font-display text-optiq-ink">4.2m</span>
            <span className="text-base md:text-lg font-mono text-optiq-ink">MEAN TIME</span>
          </div>
          <p className="text-xs text-optiq-muted font-mono mt-4">Automated Node Recovery</p>
        </div>
        <div className="flex-1 p-8 md:p-10">
          <span className="text-xs md:text-sm uppercase font-bold tracking-[0.2em] block mb-6 text-optiq-muted">System Active Logs</span>
          <div className="space-y-3">
             <div className="flex justify-between text-base md:text-lg font-mono">
                <span className="text-optiq-muted">08:14</span>
                <span className="text-optiq-success">SSL Certificates Renewed</span>
             </div>
             <div className="flex justify-between text-base md:text-lg font-mono">
                <span className="text-optiq-muted">09:02</span>
                <span className="text-optiq-ink">Automated Backup Hash Verified</span>
             </div>
             <div className="flex justify-between text-base md:text-lg font-mono">
                <span className="text-optiq-muted">10:45</span>
                <span className="text-optiq-ink">Edge Cache Purged</span>
             </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 border-t border-optiq-border pt-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
          <h2 className="text-2xl font-serif text-optiq-ink mb-12 border-b border-optiq-border pb-4">Continuous Oversight</h2>
          <div className="space-y-12">
            <div>
              <span className="text-xs md:text-sm font-mono text-optiq-muted block mb-2">01 / SECURITY</span>
              <p className="text-base md:text-lg leading-relaxed text-optiq-ink">Automated penetration checks, strict SSL policing, and zero-day patch deployments happening silently in the background.</p>
            </div>
            <div>
              <span className="text-xs md:text-sm font-mono text-optiq-muted block mb-2">02 / CONTENT STATE</span>
              <p className="text-base md:text-lg leading-relaxed text-optiq-ink">We maintain a strict version control of your marketing assets. When menus, prices, or team members change, the updates are pushed systematically.</p>
            </div>
            <div>
              <span className="text-xs md:text-sm font-mono text-optiq-muted block mb-2">03 / UPTIME ENFORCEMENT</span>
              <p className="text-base md:text-lg leading-relaxed text-optiq-ink">Global node monitoring every 60 seconds. If a region drops, traffic routes elsewhere before you even get the notification.</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
          className="bg-optiq-surface border border-optiq-border p-12 relative flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-center border-b border-optiq-border pb-4 mb-8">
              <span className="text-xs md:text-sm uppercase tracking-widest font-bold">Active Protocols</span>
              <span className="w-2 h-2 rounded-full bg-optiq-success"></span>
            </div>
            <ul className="space-y-4 font-mono text-base md:text-lg text-optiq-ink">
              <li className="flex justify-between"><span>DDoS Mitigation</span> <span className="text-optiq-success">Active</span></li>
              <li className="flex justify-between"><span>SSL/TLS Handshake</span> <span className="text-optiq-success">Secured</span></li>
              <li className="flex justify-between"><span>Asset Minification</span> <span className="text-optiq-success">Optimal</span></li>
              <li className="flex justify-between"><span>Database Replication</span> <span className="text-optiq-success">Synced</span></li>
              <li className="flex justify-between"><span>Edge Caching</span> <span className="opacity-40">Purging...</span></li>
            </ul>
          </div>
          <div className="mt-16 text-xs uppercase tracking-widest text-optiq-muted border-t border-optiq-border pt-4">
            System operates autonomously. Manual overrides disabled.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
