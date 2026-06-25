import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="flex flex-col w-full mb-6 lg:mb-24">
      {/* Stadium Media Frame Background Layer */}
      <div className="relative w-full overflow-hidden radius-stadium bg-transparent mt-6 md:mt-24 min-h-[420px] sm:min-h-[500px] md:min-h-[600px] flex items-center justify-start px-5 py-12 sm:p-10 md:p-16">
        
        <div className="relative z-10 w-full max-w-4xl text-left flex flex-col items-start">
          
          {/* Onboarding Badge & Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col items-start gap-4 mb-6"
          >
            <div className="flex items-center eyebrow text-ink-black/80">
              <span className="eyebrow-dot">•</span> DIGITAL SOLUTION AGENCY
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-ink-black mb-4 uppercase tracking-tight font-display font-medium text-3xl sm:text-5xl md:text-6xl"
          >
            Building Digital Experiences
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[18px] sm:text-[24px] md:text-[36px] text-optiq-gold font-medium mb-6 max-w-3xl leading-[1.2] uppercase tracking-wide"
          >
            For Modern Businesses
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-ink-black/80 max-w-[600px] mb-8 text-sm sm:text-lg leading-relaxed"
          >
            Optiq Solutions helps businesses grow through modern websites, custom software, AI automation, and digital growth solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col items-start gap-4 w-full"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-start items-start w-full sm:w-auto">
              <NavLink 
                to="/contact" 
                className="w-full sm:w-auto text-center inline-block bg-ink-black text-white radius-button px-8 py-3.5 font-medium hover:bg-ink-black/90 transition-all border-[1.5px] border-ink-black cursor-pointer shadow-level-1 hover:scale-[0.98]"
              >
                Get a Free Strategy Call
              </NavLink>
              <NavLink 
                to="/work" 
                className="w-full sm:w-auto text-center inline-block bg-transparent text-ink-black radius-button px-8 py-3.5 font-medium hover:bg-black/5 transition-all border-[1.5px] border-ink-black cursor-pointer hover:scale-[0.98]"
              >
                See Our Work →
              </NavLink>
            </div>
            
            <span className="text-ink-black/60 text-xs sm:text-sm font-medium tracking-wide mt-2">
              No commitment. Reply in 2 hrs.
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
