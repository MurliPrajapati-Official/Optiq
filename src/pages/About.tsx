import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-32">
        <h1 className="text-5xl md:text-[56px] font-display italic font-light text-optiq-ink leading-tight mb-6">The Firm</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-optiq-muted">Organizational Mandate / Ref 006</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="col-span-1 md:col-span-4"
         >
           <ul className="space-y-6 text-xs md:text-sm uppercase tracking-widest font-bold text-optiq-muted border-l border-optiq-border pl-6">
             <li>EST. 2024</li>
             <li>LOC. SAN FRANCISCO</li>
             <li>CAP. 45 ACTIVE NODES</li>
             <li>SYS. FULLY REDUNDANT</li>
           </ul>
         </motion.div>

         <motion.div 
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2 }}
           className="col-span-1 md:col-span-8 space-y-12 max-w-[600px]"
         >
           <p className="text-xl md:text-2xl font-serif text-optiq-ink leading-relaxed">
             Most businesses do not need another redesign. They need their current infrastructure to actually work.
           </p>
           
           <div className="space-y-6 text-base md:text-lg text-optiq-ink leading-relaxed">
             <p>
               We founded Optiq after watching countless companies pay exorbitant fees for beautiful websites that degraded within months because nobody was tasked with maintaining them.
             </p>
             <p>
               We are not a creative agency. We do not chase awards. We are a technical operations firm that functions as your dedicated digital department. When you hire us, you are buying reliability, security, and the peace of mind that comes from knowing your digital footprint is monitored and managed by professionals.
             </p>
             <p>
               We build systems that don't break, and we manage them so you don't have to.
             </p>
           </div>
           
           <div className="pt-12 border-t border-optiq-border inline-block">
             <div className="text-xs md:text-sm font-mono font-bold uppercase tracking-widest text-optiq-ink">
               [ END OF MANDATE ]
             </div>
           </div>
         </motion.div>
      </div>
    </div>
  );
}
