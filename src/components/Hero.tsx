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
          
          {/* Onboarding Badge & Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col items-center gap-4 mb-6"
          >
            {/* Pulsing Badge */}
            <div className="flex items-center gap-2 px-4 py-1.5 bg-optiq-gold/10 border border-optiq-gold/30 rounded-full text-xs font-semibold text-optiq-gold tracking-wider uppercase shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-optiq-gold opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-optiq-gold"></span>
              </span>
              7-Day Onboarding, Guaranteed
            </div>

            <div className="flex items-center eyebrow text-white/80">
              <span className="eyebrow-dot">•</span> DIGITAL SOLUTION AGENCY
            </div>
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
            className="flex flex-col items-center gap-4 w-full"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
              <NavLink 
                to="/contact" 
                className="w-full sm:w-auto text-center inline-block bg-white text-ink-black radius-button px-8 py-3.5 font-medium hover:bg-canvas-cream transition-all border-[1.5px] border-white cursor-pointer shadow-level-1 hover:scale-[0.98]"
              >
                Get a Free Strategy Call
              </NavLink>
              <NavLink 
                to="/work" 
                className="w-full sm:w-auto text-center inline-block bg-transparent text-white radius-button px-8 py-3.5 font-medium hover:bg-white/10 transition-all border-[1.5px] border-white cursor-pointer hover:scale-[0.98]"
              >
                See Our Work →
              </NavLink>
            </div>
            
            <span className="text-white/60 text-xs sm:text-sm font-medium tracking-wide mt-2">
              No commitment. Reply in 2 hrs.
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
