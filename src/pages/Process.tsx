import { motion } from 'motion/react';

const steps = [
  { num: "01", phase: "Infrastructural Audit", desc: "We map your entire digital footprint. Every domain, hosting provider, connected API, and employee access point. We identify vulnerabilities and operational bottlenecks." },
  { num: "02", phase: "Hardening & Consolidation", desc: "We migrate assets to enterprise-grade infrastructure. We implement strict security protocols, optimize database queries, and establish centralized control." },
  { num: "03", phase: "Standard Operating Procedures", desc: "We create a strict ruleset for your operations. If pricing changes, it updates everywhere. If a form breaks, an alert is triggered. We remove manual intervention." },
  { num: "04", phase: "Active Management", desc: "You run the business. We run the systems. You contact your dedicated operations manager for any digital requirement, and we execute it against the established SLAs." }
];

export default function Process() {
  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 md:px-24 py-20 min-h-screen">
       <div className="mb-24 max-w-[600px]">
        <h1 className="text-5xl md:text-[56px] font-display italic font-light text-optiq-ink leading-tight mb-6">Operations Manual</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-optiq-muted">Standard Procedure / Ref 005</p>
      </div>

      <div className="relative border-l border-optiq-border ml-4 md:ml-8 pl-8 md:pl-20 py-8">
        {steps.map((step, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            key={step.num}
            className="mb-24 relative"
          >
            <div className="absolute -left-[37px] md:-left-[85px] top-1 w-[10px] h-[10px] bg-optiq-ink rounded-full"></div>
            
            <div className="flex flex-col md:flex-row gap-6 md:gap-16">
              <span className="text-3xl font-serif text-optiq-muted/40 italic flex-shrink-0">{step.num} /</span>
              <div>
                <h3 className="text-xl font-bold text-optiq-ink tracking-tight mb-4">{step.phase}</h3>
                <p className="text-base md:text-lg text-optiq-ink leading-relaxed max-w-[500px]">{step.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
        
        <div className="absolute -left-[6px] bottom-0 w-3 h-3 border border-optiq-ink bg-optiq-bg"></div>
      </div>
    </div>
  );
}
