import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="flex flex-col w-full mb-12 lg:mb-24">
      {/* Stadium Media Frame Background Layer */}
      <div className="relative w-full overflow-hidden radius-stadium bg-ink-black shadow-level-2 mt-20 md:mt-24 min-h-[500px] md:min-h-[600px] flex items-center justify-center p-8 md:p-16">
        
        {/* Very subtle background texture or image could go here, currently dark solid with soft noise */}
        <div className="absolute inset-0 bg-gradient-to-tr from-ink-black to-[#2A2A28] opacity-80 mix-blend-overlay"></div>

        <div className="relative z-10 w-full max-w-4xl text-center flex flex-col items-center">
          
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center eyebrow text-white/80 mb-6"
          >
            <span className="eyebrow-dot">•</span> DIGITAL SOLUTION AGENCY
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-white mb-6 uppercase tracking-tight font-display font-medium text-4xl sm:text-5xl md:text-6xl"
          >
            Building Digital Experiences
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[24px] md:text-[36px] text-optiq-gold font-medium mb-10 max-w-3xl leading-[1.2] uppercase tracking-wide"
          >
            For Modern Businesses
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/80 max-w-[600px] mb-12 text-lg leading-relaxed"
          >
            Optiq Solutions helps businesses grow through modern websites, custom software, AI automation, and digital growth solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {/* Primary Outlined Pill (on dark background) */}
            <NavLink to="/contact" className="inline-block bg-white text-ink-black radius-button px-6 py-3 font-medium hover:bg-canvas-cream transition-colors border-[1.5px] border-white">
              Request Consultation
            </NavLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
