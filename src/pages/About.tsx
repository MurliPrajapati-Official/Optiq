import { motion } from 'motion/react';
import AnimatedContent from "../components/AnimatedContent";

const values = [
  {
    title: "Precision",
    desc: "We maintain a zero-tolerance policy for broken forms, layout bugs, or database desyncs. Every script, integration, and portal page is verified programmatically and manually."
  },
  {
    title: "Reliability",
    desc: "Your digital assets are under constant watch. We monitor registrars, certificates, database states, and response times to catch issues before your customers do."
  },
  {
    title: "Direct Access",
    desc: "We bypass standard ticketing queues and support tiers. Clients get direct contact channels to senior technical leads, enabling quick support when edits are needed."
  },
  {
    title: "Transparency",
    desc: "No hidden developer hours or mysterious support invoices. We consolidate all billing pathways and provide clear, simple reports on your digital footprint health."
  }
];

export default function About() {
  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen">
      <div className="mb-24 sm:mb-32">
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">The Firm</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray">• Organizational Mandate / Ref 006</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-16">
        <AnimatedContent
          distance={150}
          direction="horizontal"
          reverse={true}
          duration={0.8}
          delay={0.1}
          className="col-span-1 md:col-span-4"
        >
          <ul className="space-y-4 text-xs md:text-sm uppercase tracking-wider font-semibold text-slate-gray border-l border-black/10 pl-6 mb-8 md:mb-0">
            <li>EST. 2026</li>
            <li>LOC. INDIA</li>
            <li>OVERSIGHT. 45 ACTIVE PORTALS</li>
            <li>STEWARDSHIP. CONTINUOUS</li>
          </ul>
        </AnimatedContent>

        <AnimatedContent
          distance={150}
          direction="horizontal"
          duration={0.8}
          delay={0.2}
          className="col-span-1 md:col-span-8 space-y-10 sm:space-y-12 max-w-[700px]"
        >
          {/* Who We Are & Origin Story */}
          <div className="space-y-6 text-sm sm:text-base md:text-[17px] text-slate-gray leading-relaxed bg-white border border-black/5 rounded-2xl p-8 shadow-level-1">
            <h2 className="text-xl sm:text-2xl font-semibold text-ink-black uppercase mb-4 tracking-tight">Who We Are</h2>
            <p>
              Optiq Solutions is a digital agency focused on creating impactful digital experiences for modern businesses. Through web development, software solutions, AI automation, and digital growth strategies, we help businesses adapt, scale, and succeed in an increasingly digital world.
            </p>
            <h3 className="text-md sm:text-lg font-semibold text-ink-black uppercase mt-6 mb-2 tracking-tight">Our Origin</h3>
            <p>
              We noticed a critical gap in how digital projects were handled. Traditional agencies deliver a website or portal and immediately walk away, leaving business owners to manage domains, server configurations, and API keys. Without continuous oversight, forms break, SSL certs expire, and local listings desync.
            </p>
            <p>
              We established Optiq Solutions to serve as active, long-term digital stewards. We combine creative engineering with technical monitoring to ensure your digital infrastructure remains secure and operational.
            </p>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white border border-black/5 rounded-2xl p-8 shadow-level-1 text-slate-gray">
              <h3 className="text-lg font-semibold uppercase mb-3 text-optiq-gold">Our Vision</h3>
              <p className="text-sm leading-relaxed">
                To become a trusted digital partner, helping businesses grow through innovative and future-ready technology solutions that create lasting value.
              </p>
            </div>

            <div className="bg-white border border-black/5 rounded-2xl p-8 shadow-level-1 text-slate-gray">
              <h3 className="text-lg font-semibold uppercase mb-3 text-optiq-gold">Our Mission</h3>
              <p className="text-sm leading-relaxed">
                To deliver modern digital solutions that help businesses build, scale, and succeed through technology, creativity, and innovation.
              </p>
            </div>
          </div>
        </AnimatedContent>
      </div>

      {/* Core Operating Values */}
      <div className="mt-24 pt-16 border-t border-black/10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-black mb-12 uppercase text-center md:text-left">
          Core Operating Values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              key={v.title}
              className="bg-white border border-black/5 rounded-2xl p-6 shadow-level-1 hover:shadow-level-2 transition-all duration-300"
            >
              <span className="text-xs font-mono text-optiq-gold font-bold block mb-2">0{i+1} /</span>
              <h3 className="text-lg font-semibold text-ink-black uppercase mb-3">{v.title}</h3>
              <p className="text-xs sm:text-sm text-slate-gray leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
