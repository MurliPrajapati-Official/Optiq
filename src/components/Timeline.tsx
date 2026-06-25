import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const events = [
  { action: "Initial Launch", detail: "Custom development and clean production deployment." },
  { label: "Oversight", action: "Proactive Audit", detail: "Complete cataloging of all forms, domains, and assets." },
  { action: "Billing Sync", detail: "Credential protection and renewal pathways secured." },
  { action: "Daily Checks", detail: "Uptime and form routing verified automatically." },
  { action: "On-Demand Updates", detail: "Copy, hours, and lists updated within two hours." },
  { action: "Continuous Growth", detail: "Iterative scaling and optimization of digital assets.", highlight: true },
];

export default function Timeline() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentActiveIndexRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const trigger = ScrollTrigger.create({
      id: "timeline-trigger",
      trigger: container,
      start: "top 70%",
      end: "bottom 30%",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        const index = Math.min(Math.floor(p * 5.99), 5);
        if (index !== currentActiveIndexRef.current) {
          currentActiveIndexRef.current = index;
          setActiveIndex(index);
        }
      }
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="py-12 md:py-24 w-full bg-canvas-cream relative z-10 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="flex items-center eyebrow text-slate-gray mb-6">
          <span className="eyebrow-dot">•</span> TIMELINE
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-[56px] font-medium text-ink-black mb-10 md:mb-20 leading-[1.1] tracking-tight uppercase">
          Evolution of Excellence
        </h2>
        
        {/* DESKTOP TIMELINE */}
        <div className="hidden md:block w-full relative">
          {/* Connector Line */}
          <div className="absolute top-4 left-0 right-0 h-[1.5px] bg-black/10 z-0"></div>
          
          {/* Timeline Columns Grid */}
          <div className="grid grid-cols-6 gap-8 xl:gap-12 relative z-10">
            {events.map((event, i) => (
              <div 
                key={i} 
                className="relative text-slate-gray"
              >
                {/* Node Checkpoint Dot */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-500 mb-8 ${
                  i <= activeIndex 
                    ? event.highlight ? 'bg-optiq-gold text-white shadow-level-1' : 'bg-ink-black text-white shadow-level-1' 
                    : 'bg-white border border-black/10 text-slate-gray'
                }`}>
                  <span className="text-[12px] font-medium">0{i + 1}</span>
                </div>

                {/* Animated content container */}
                <div className={`transition-all duration-500 transform ${
                  i <= activeIndex ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-2'
                }`}>
                  <h3 className={`text-lg font-semibold tracking-tight mb-3 transition-colors duration-300 ${
                    i <= activeIndex ? (event.highlight ? 'text-optiq-gold' : 'text-ink-black') : 'text-slate-gray'
                  }`}>
                    {event.action}
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-slate-gray">
                    {event.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE TIMELINE */}
        <div className="block md:hidden relative pl-10 min-h-[500px] text-slate-gray">
          {/* Vertical track line container */}
          <div className="absolute left-[15px] top-4 bottom-4 w-[1.5px] bg-black/10"></div>

          {/* Timeline vertical items stack */}
          <div className="space-y-12">
            {events.map((event, i) => (
              <div 
                key={i} 
                className="relative"
              >
                {/* Node Checkpoint Dot */}
                <div className={`absolute -left-10 top-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-500 ${
                  i <= activeIndex 
                    ? event.highlight ? 'bg-optiq-gold text-white shadow-level-1' : 'bg-ink-black text-white shadow-level-1' 
                    : 'bg-white border border-black/10 text-slate-gray'
                }`}>
                  <span className="text-[12px] font-medium">0{i + 1}</span>
                </div>
                
                {/* Animated mobile content container */}
                <div className={`transition-all duration-500 transform pt-1 ${
                  i <= activeIndex ? 'opacity-100 translate-x-0' : 'opacity-30 translate-x-2'
                }`}>
                  <h3 className={`text-lg font-semibold tracking-tight mb-2 transition-colors duration-300 ${
                    i <= activeIndex ? (event.highlight ? 'text-optiq-gold' : 'text-ink-black') : 'text-slate-gray'
                  }`}>
                    {event.action}
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-slate-gray">
                    {event.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
