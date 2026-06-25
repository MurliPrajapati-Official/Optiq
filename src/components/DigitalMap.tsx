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
    <section className="w-full flex-1 bg-transparent p-5 sm:p-8 md:p-12 flex flex-col mt-4 md:mt-0 text-slate-gray">
      <div className="flex items-center eyebrow text-slate-gray mb-8">
        <span className="eyebrow-dot">•</span> ECOSYSTEM MAP
      </div>

      <div className="flex flex-col h-full justify-center">
        <h3 className="text-3xl md:text-4xl font-bold tracking-wider text-ink-black uppercase mb-8">
          Core Systems
        </h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-8">
          {nodes.map((node, i) => (
            <motion.li 
              key={node.label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex items-center text-xl sm:text-2xl text-slate-gray font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-optiq-gold mr-4"></span>
              {node.label}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
