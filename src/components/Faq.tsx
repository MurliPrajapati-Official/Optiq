import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const faqsList = [
  {
    q: "How is this different from a creative agency or standard developer?",
    a: "We do not build a website and walk away. We function as your dedicated digital department. Once we consolidate your assets, we actively manage domain renewals, verify lead forms, and execute copy updates within hours. You get continuous stewardship rather than project-based hand-offs."
  },
  {
    q: "What updates can I request under active management?",
    a: "Any changes required to keep your online presence useful and accurate. This includes updating menu pricing, altering business hours, publishing calendar events, adding announcements, updating bios, and deploying new landing pages."
  },
  {
    q: "How fast are update requests executed?",
    a: "Standard update requests (text edits, menu revisions, image swaps) are executed and verified across devices within 2 hours. Critical updates (broken forms, checkout failures) are triaged and resolved within 15 minutes."
  },
  {
    q: "Who handles my requests? Do I have to use a ticket queue?",
    a: "There are no automated queues or junior support desks. You communicate directly with a senior operations manager via email or phone. The same person who oversees your assets executes your updates, ensuring absolute accuracy and zero lag."
  },
  {
    q: "Do I retain legal ownership of my domain and accounts?",
    a: "Absolutely. While we consolidate billing credentials and administrative access under our management system to prevent lapses, all domains, accounts, and designs remain 100% legally owned by your business."
  }
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-24 lg:py-32 w-screen relative left-1/2 -translate-x-1/2 bg-lifted-cream my-6 md:my-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Left Column: Heading */}
        <div className="lg:col-span-4">
          <div className="flex items-center eyebrow text-slate-gray mb-6">
            <span className="eyebrow-dot">•</span> INQUIRIES
          </div>
          <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink-black leading-[1.1] uppercase">
            Frequent Questions
          </h2>
          <p className="mt-6 text-[16px] text-slate-gray font-[450] leading-relaxed">
            Everything you need to know about our active stewardship and digital infrastructure management.
          </p>
        </div>

        {/* Right Column: Q&A List */}
        <div className="lg:col-span-8 border-t border-black/10">
          {faqsList.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="border-b border-black/10 transition-all text-slate-gray">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full py-8 flex justify-between items-center group text-left cursor-pointer"
                >
                  <span className={`text-[18px] sm:text-[20px] pr-8 transition-colors duration-300 font-medium ${isOpen ? 'text-optiq-gold' : 'text-ink-black group-hover:text-optiq-gold'}`}>
                    {faq.q}
                  </span>
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen ? 'border-optiq-gold text-optiq-gold' : 'border-black/10 text-slate-gray group-hover:border-optiq-gold group-hover:text-optiq-gold'}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                      {isOpen ? (
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                      ) : (
                        <>
                          <line x1="12" y1="5" x2="12" y2="19"></line>
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                        </>
                      )}
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pr-12 text-[16px] leading-[1.6] text-slate-gray font-[450]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
