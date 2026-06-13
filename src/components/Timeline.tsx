import { motion } from 'motion/react';

const events = [
  { action: "Launch Website", detail: "Initial deployment complete." },
  { action: "Menu Outdated", detail: "Changes required, team busy." },
  { action: "Forms Break", detail: "API integration failure." },
  { action: "Nobody Updates Anything", detail: "Lack of internal resources." },
  { action: "Customers Stop Trusting It", detail: "Decreased conversion rate." },
  { action: "Optiq Takes Over", detail: "Full management initiated.", highlight: true },
];

export default function Timeline() {
  return (
    <section className="py-24 w-full border-t border-optiq-border/50">
      <div className="max-w-[720px]">
        <h2 className="text-4xl md:text-[48px] font-display italic font-light text-optiq-ink mb-20 leading-[1.1]">The Lifecycle of Neglect</h2>
        
        <div className="flex flex-col">
          {events.map((event, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex items-start gap-8 group"
            >
              <div className="flex flex-col items-center h-full pt-2">
                <div className={`w-[6px] h-[6px] rounded-full transition-all duration-300 ${event.highlight ? 'bg-[#111111] scale-[1.5]' : 'bg-optiq-border group-hover:bg-optiq-muted'}`} />
                {i !== events.length - 1 && (
                  <div className="w-[1px] h-16 bg-optiq-border/50 mt-3 group-hover:bg-optiq-border transition-colors duration-300" />
                )}
              </div>
              
              <div className="pb-16 pt-0">
                <h3 className={`text-lg font-medium tracking-tight ${event.highlight ? 'text-optiq-ink' : 'text-optiq-muted group-hover:text-optiq-ink transition-colors'}`}>
                  {event.action}
                </h3>
                <p className="text-sm md:text-base font-mono text-optiq-muted mt-3 opacity-0 group-hover:opacity-100 transition-opacity translate-y-1 group-hover:translate-y-0 text-balance leading-relaxed">
                  {event.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
