import { motion } from 'motion/react';

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 w-full border-t border-optiq-border/50 bg-optiq-surface mt-10 rounded-sm mb-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="max-w-[720px] mx-auto text-center px-4"
      >
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-display italic font-light leading-[1.1] tracking-tight mb-16">
          <span className="text-optiq-ink block mb-4">You run the business.</span>
          <span className="text-optiq-muted block">We keep your online presence running.</span>
        </h2>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
          <button className="px-10 py-5 bg-optiq-ink text-optiq-bg text-xs md:text-sm items-center justify-center flex font-bold tracking-[0.2em] uppercase transition-colors duration-400 border border-optiq-ink hover:bg-transparent hover:text-optiq-ink">
            Book Consultation
          </button>
          <button className="px-10 py-5 border border-optiq-border bg-transparent text-optiq-ink text-xs md:text-sm items-center justify-center flex font-bold tracking-[0.2em] uppercase hover:bg-optiq-ink hover:border-optiq-ink hover:text-optiq-bg transition-colors duration-400">
            Request Website Audit
          </button>
        </div>
      </motion.div>
    </section>
  );
}
