import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function FinalCTA() {
  const navigate = useNavigate();

  return (
    <section className="py-12 md:py-24 lg:py-32 w-full my-6 md:my-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="max-w-[1000px] mx-auto bg-ink-black rounded-3xl shadow-level-2 py-12 px-5 sm:p-12 md:p-20 text-left relative overflow-hidden flex flex-col items-start"
      >
        {/* Soft decorative background fade */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2A2A28] to-ink-black opacity-80 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-optiq-gold/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>

        <div className="relative z-10 w-full">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-medium tracking-tight mb-8 md:mb-12 text-white leading-[1.1] uppercase">
            <span className="block mb-2 md:mb-4 text-white/90">You run the business.</span>
            <span className="block text-white">We keep your online presence running.</span>
          </h2>
          
          <div className="flex flex-col sm:flex-row items-start justify-start gap-4 sm:gap-6 mt-12 w-full">
            <button 
              onClick={() => {
                const element = document.getElementById('calendly-booking');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                } else {
                  navigate('/contact');
                }
              }}
              className="w-full sm:w-auto px-8 py-4 bg-white text-ink-black text-[16px] items-center justify-center flex font-medium transition-transform duration-300 rounded-full hover:scale-[0.98] cursor-pointer border-[1.5px] border-white"
            >
              Book a Call (Calendly)
            </button>
            <button 
              onClick={() => navigate('/work')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent text-white text-[16px] items-center justify-center flex font-medium hover:bg-white/10 transition-colors duration-300 cursor-pointer rounded-full border-[1.5px] border-white"
            >
              See Our Work →
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
