import { motion } from 'motion/react';

export default function DigitalMap() {
  return (
    <section className="w-full flex-1 min-h-[350px] md:min-h-[500px] border border-optiq-border bg-optiq-surface relative p-6 md:p-8 flex flex-col mt-4 md:mt-0 shadow-sm">
      <div className="text-xs md:text-sm uppercase font-bold tracking-[0.2em] text-optiq-muted mb-6">Ecosystem Map / Ref 001</div>
      
      <div className="flex-1 w-full relative min-h-[250px]">
         {/* SVG connecting lines */}
         <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            {/* Left side lines */}
            <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="var(--color-optiq-border)" strokeWidth="1" />
            <line x1="15%" y1="50%" x2="50%" y2="50%" stroke="var(--color-optiq-border)" strokeWidth="1" />
            <line x1="20%" y1="80%" x2="50%" y2="50%" stroke="var(--color-optiq-border)" strokeWidth="1" />
            
            {/* Right side lines */}
            <line x1="80%" y1="25%" x2="50%" y2="50%" stroke="var(--color-optiq-border)" strokeWidth="1" />
            <line x1="80%" y1="75%" x2="50%" y2="50%" stroke="var(--color-optiq-border)" strokeWidth="1" />
         </svg>

         {/* Center Node */}
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-32 md:h-32 bg-optiq-bg border border-optiq-ink rounded-full flex flex-col items-center justify-center z-10 shadow-sm">
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-[#111111] text-center leading-tight">OPTIQ<br/>CORE</span>
         </div>

         {/* Outer Nodes */}
         <div className="absolute top-[20%] left-[20%] transform -translate-x-1/2 -translate-y-1/2 bg-optiq-bg border border-optiq-border px-3 md:px-5 py-2 md:py-3 z-10 text-[10px] md:text-xs font-mono tracking-widest uppercase text-optiq-ink shadow-sm">Security</div>
         <div className="absolute top-[50%] left-[15%] transform -translate-x-1/2 -translate-y-1/2 bg-optiq-bg border border-optiq-border px-3 md:px-5 py-2 md:py-3 z-10 text-[10px] md:text-xs font-mono tracking-widest uppercase text-optiq-ink shadow-sm">Performance</div>
         <div className="absolute top-[80%] left-[20%] transform -translate-x-1/2 -translate-y-1/2 bg-optiq-bg border border-optiq-border px-3 md:px-5 py-2 md:py-3 z-10 text-[10px] md:text-xs font-mono tracking-widest uppercase text-optiq-ink shadow-sm">Updates</div>

         <div className="absolute top-[25%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 bg-optiq-bg border border-optiq-border px-3 md:px-5 py-2 md:py-3 z-10 text-[10px] md:text-xs font-mono tracking-widest uppercase text-optiq-ink shadow-sm">Analytics</div>
         <div className="absolute top-[75%] left-[80%] transform -translate-x-1/2 -translate-y-1/2 bg-optiq-bg border border-optiq-border px-3 md:px-5 py-2 md:py-3 z-10 text-[10px] md:text-xs font-mono tracking-widest uppercase text-optiq-ink shadow-sm">Compliance</div>
      </div>
    </section>
  );
}
