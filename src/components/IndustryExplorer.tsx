import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const industries = [
  {
    name: "Restaurant",
    problem: "Menus get outdated, online ordering breaks during rush hour, and reviews go unmanaged.",
    approach: "We sync the POS with the website, automate health checks on ordering forms, and maintain a unified digital presence."
  },
  {
    name: "School",
    problem: "Admissions pages are hard to navigate, event calendars are stale, and parents can't find forms.",
    approach: "Restructured information architecture, implemented automated calendar syncs, and provided a managed portal update service."
  },
  {
    name: "Startup",
    problem: "Constantly pivoting messaging breaks the site structure, integrations fail silently.",
    approach: "Built a flexible, component-driven architecture managed entirely by our ops team for rapid deployments."
  },
  {
    name: "Local Business",
    problem: "Google Business profile is outdated, leads fall through the cracks, and the website looks abandoned.",
    approach: "Unified local SEO management, implemented automated lead routing, and established a regular content cadence."
  }
];

export default function IndustryExplorer() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 w-full border-t border-optiq-border/50">
      <div className="mb-16">
        <h2 className="text-xs md:text-sm font-bold tracking-[0.2em] text-optiq-muted uppercase">Case Study Directory / Ref 004</h2>
      </div>

      <div className="flex flex-col border-t border-optiq-border/50">
        {industries.map((industry, i) => {
          const isOpen = openIndex === i;
          
          return (
            <div key={industry.name} className="border-b border-optiq-border/50 bg-optiq-bg">
              <button 
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="w-full py-8 md:py-10 flex justify-between items-center group text-left cursor-pointer transition-colors hover:bg-optiq-surface/50"
              >
                <span className={`text-3xl md:text-5xl font-display italic font-light transition-colors duration-300 ${isOpen ? 'text-optiq-ink' : 'text-optiq-ink/60 group-hover:text-optiq-ink'}`}>
                  {industry.name}
                </span>
                <span className="text-optiq-muted font-mono text-xs hidden sm:block">
                   {isOpen ? '[-]' : '[+]'}
                </span>
              </button>
              
              <AnimatePresence>
                {isOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pb-12 pt-4 grid grid-cols-1 md:grid-cols-2 gap-12 text-sm max-w-[800px]">
                      <div>
                        <h4 className="text-optiq-muted uppercase tracking-widest text-xs mb-3 font-mono font-bold">Diagnosed Problem</h4>
                        <p className="leading-relaxed text-optiq-ink text-base md:text-lg">{industry.problem}</p>
                      </div>
                      <div>
                        <h4 className="text-optiq-muted uppercase tracking-widest text-xs mb-3 font-mono font-bold">Operational Approach</h4>
                        <p className="leading-relaxed text-optiq-ink text-base md:text-lg">{industry.approach}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
