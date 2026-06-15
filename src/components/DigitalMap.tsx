import { motion } from 'motion/react';

const nodes = [
  { label: "Content & Copy" },
  { label: "Domain & DNS" },
  { label: "Form Integrations" },
  { label: "Search Listings" },
  { label: "Asset Security" },
];

export default function DigitalMap() {
  return (
    <section className="w-full flex-1 min-h-[300px] md:min-h-[500px] bg-white border border-black/5 rounded-3xl relative p-6 sm:p-8 md:p-12 flex flex-col mt-4 md:mt-0 shadow-level-1 overflow-hidden text-slate-gray">
      <div className="flex items-center eyebrow text-slate-gray mb-8 relative z-10">
        <span className="eyebrow-dot">•</span> ECOSYSTEM MAP
      </div>

      {/* Mobile: responsive flex list layout */}
      <div className="flex md:hidden flex-col items-center gap-6 flex-1 justify-center py-4 relative z-10">
        {nodes.slice(0, 2).map((node) => (
          <div key={node.label} className="bg-white rounded-full px-6 py-3 text-[14px] font-semibold text-ink-black shadow-level-1 text-center w-full max-w-[200px] border border-black/5">
            {node.label}
          </div>
        ))}

        {/* Center Node */}
        <div className="w-24 h-24 bg-ink-black rounded-full flex flex-col items-center justify-center shadow-level-1 my-2">
          <span className="text-[12px] font-bold tracking-wider text-white text-center leading-tight uppercase">CORE<br />SYSTEMS</span>
        </div>

        {nodes.slice(2).map((node) => (
          <div key={node.label} className="bg-white rounded-full px-6 py-3 text-[14px] font-semibold text-ink-black shadow-level-1 text-center w-full max-w-[200px] border border-black/5">
            {node.label}
          </div>
        ))}
        
        {/* Subtle decorative orbital line behind the mobile stack */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-optiq-gold/20 -z-10"></div>
      </div>

      {/* Desktop: absolute-positioned network diagram */}
      <div className="hidden md:block flex-1 w-full relative min-h-[350px]">
        {/* Decorative Orbital Lines */}
        <svg className="absolute inset-0 w-full h-full z-0" preserveAspectRatio="none">
          {/* Subtle curved orbital paths */}
          <path d="M 20% 25% Q 50% 10% 80% 25%" fill="none" stroke="var(--color-optiq-gold)" strokeWidth="1" strokeDasharray="4 4" className="opacity-30" />
          <path d="M 15% 50% Q 50% 80% 80% 50%" fill="none" stroke="var(--color-optiq-gold)" strokeWidth="1" strokeDasharray="4 4" className="opacity-30" />
          
          {/* Direct connections */}
          <line x1="20%" y1="25%" x2="50%" y2="50%" stroke="var(--color-optiq-gold)" strokeWidth="1" className="opacity-40" />
          <line x1="15%" y1="50%" x2="50%" y2="50%" stroke="var(--color-optiq-gold)" strokeWidth="1" className="opacity-40" />
          <line x1="20%" y1="75%" x2="50%" y2="50%" stroke="var(--color-optiq-gold)" strokeWidth="1" className="opacity-40" />
          <line x1="80%" y1="25%" x2="50%" y2="50%" stroke="var(--color-optiq-gold)" strokeWidth="1" className="opacity-40" />
          <line x1="80%" y1="75%" x2="50%" y2="50%" stroke="var(--color-optiq-gold)" strokeWidth="1" className="opacity-40" />
        </svg>

        {/* Center Node */}
        <motion.div 
          animate={{
            boxShadow: ["0px 4px 24px rgba(0,0,0,0.04)", "0px 12px 32px rgba(0,0,0,0.08)", "0px 4px 24px rgba(0,0,0,0.04)"]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-ink-black rounded-full flex flex-col items-center justify-center z-20"
        >
          <span className="text-[14px] font-bold tracking-wider text-white text-center leading-tight uppercase">CORE<br />SYSTEMS</span>
        </motion.div>

        {/* Outer Nodes */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="absolute top-[25%] left-[20%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full px-6 py-3 z-20 text-[14px] font-semibold text-ink-black shadow-level-1 cursor-default border border-black/5"
        >
          Content & Copy
        </motion.div>
        
        <motion.div 
          whileHover={{ y: -2 }}
          className="absolute top-[50%] left-[15%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full px-6 py-3 z-20 text-[14px] font-semibold text-ink-black shadow-level-1 cursor-default border border-black/5"
        >
          Domain & DNS
        </motion.div>
        
        <motion.div 
          whileHover={{ y: -2 }}
          className="absolute top-[75%] left-[20%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full px-6 py-3 z-20 text-[14px] font-semibold text-ink-black shadow-level-1 cursor-default border border-black/5"
        >
          Form Integrations
        </motion.div>
        
        <motion.div 
          whileHover={{ y: -2 }}
          className="absolute top-[25%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full px-6 py-3 z-20 text-[14px] font-semibold text-ink-black shadow-level-1 cursor-default border border-black/5"
        >
          Search Listings
        </motion.div>
        
        <motion.div 
          whileHover={{ y: -2 }}
          className="absolute top-[75%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full px-6 py-3 z-20 text-[14px] font-semibold text-ink-black shadow-level-1 cursor-default border border-black/5"
        >
          Asset Security
        </motion.div>
      </div>
    </section>
  );
}
