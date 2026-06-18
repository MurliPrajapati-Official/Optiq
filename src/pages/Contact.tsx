import { motion } from 'motion/react';

export default function Contact() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end">
        <div>
          <h1 className="text-5xl md:text-[56px] font-display italic font-light text-optiq-ink leading-tight mb-6">Initiate Consultation</h1>
          <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-optiq-muted">Communication / Ref 007</p>
        </div>
        <div className="mt-8 md:mt-0 text-xs md:text-sm font-mono text-optiq-success uppercase tracking-widest border border-optiq-success px-3 py-1">
          Lines Open: Receiving Logs
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 border-t border-optiq-border pt-16">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="order-2 md:order-1">
          <form className="space-y-8 max-w-[500px]">
            <div className="flex flex-col">
              <label className="text-xs md:text-sm font-bold uppercase tracking-widest text-optiq-ink mb-3">Entity Name</label>
              <input type="text" className="border border-optiq-border bg-optiq-surface px-4 py-3 text-base md:text-lg font-serif focus:outline-none focus:border-optiq-ink transition-colors" placeholder="Business or Organization" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs md:text-sm font-bold uppercase tracking-widest text-optiq-ink mb-3">Primary Contact ID</label>
              <input type="email" className="border border-optiq-border bg-optiq-surface px-4 py-3 text-base md:text-lg font-serif focus:outline-none focus:border-optiq-ink transition-colors" placeholder="Email Address" />
            </div>
            <div className="flex flex-col">
              <label className="text-xs md:text-sm font-bold uppercase tracking-widest text-optiq-ink mb-3">Current Infrastructure Status</label>
              <textarea rows={4} className="border border-optiq-border bg-optiq-surface px-4 py-3 text-base md:text-lg font-serif focus:outline-none focus:border-optiq-ink transition-colors resize-none" placeholder="Describe the current operational challenges..." />
            </div>
            <button type="button" className="w-full bg-optiq-ink text-optiq-bg text-xs md:text-sm font-bold uppercase tracking-[0.2em] py-4 hover:bg-optiq-bg hover:text-optiq-ink border border-optiq-ink transition-colors mt-8">
              Transmit Request
            </button>
          </form>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="order-1 md:order-2 space-y-16">
           <div>
             <h3 className="text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted mb-4 border-b border-optiq-border pb-2">Direct Channel</h3>
             <p className="text-xl font-serif text-optiq-ink">operations@optiq.sys</p>
           </div>
           <div>
             <h3 className="text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted mb-4 border-b border-optiq-border pb-2">Headquarters</h3>
             <p className="text-base md:text-lg text-optiq-ink leading-relaxed">
               142 Operational Ave.<br />
               San Francisco, CA<br />
               Sector 4
             </p>
           </div>
           <div className="bg-optiq-surface p-6 border border-optiq-border shadow-sm">
             <div className="flex justify-between items-center mb-4">
               <span className="text-xs md:text-sm uppercase font-bold tracking-widest">SLA Notice</span>
             </div>
             <p className="text-base md:text-lg font-mono text-optiq-muted leading-relaxed">
               All consultation requests are reviewed by a senior operations manager. Expected response time is &lt; 4 hours during standard operational windows.
             </p>
           </div>
        </motion.div>
      </div>

    </div>
  );
}
