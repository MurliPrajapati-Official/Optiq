import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="flex flex-col w-full">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.6 }}
        className="w-full mb-12 hidden md:block" // Removed optiq text since header has it
      >
      </motion.div>

      <div className="w-full">
        <motion.h1 
          initial={{ opacity: 0, y: 10 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[44px] md:text-[56px] font-display italic font-light text-optiq-ink leading-[1.05] tracking-tight mb-8"
        >
          We build and manage the digital side of your business.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-optiq-muted text-base md:text-lg max-w-[540px] leading-relaxed pt-2"
        >
          We operate as a digital department, not an agency. Our infrastructure monitoring and maintenance cycles ensure your operations remain invisible to the user but critical to the business.
        </motion.p>
      </div>
    </section>
  );
}
