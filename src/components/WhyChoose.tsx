import { motion } from 'motion/react';

const reasons = [
  {
    title: "INNOVATION FIRST",
    desc: "We leverage modern technologies, creative thinking, and industry best practices to deliver future-ready digital solutions."
  },
  {
    title: "QUALITY & RELIABILITY",
    desc: "We build high-performance websites, software, and digital systems that are secure, scalable, and dependable."
  },
  {
    title: "BUSINESS-FOCUSED APPROACH",
    desc: "Every project is designed with clear business goals in mind, ensuring measurable growth, efficiency, and long-term value."
  },
  {
    title: "LONG-TERM PARTNERSHIP",
    desc: "From planning and development to maintenance and growth, we support businesses at every stage of their digital journey."
  }
];

export default function WhyChoose() {
  return (
    <section className="py-12 md:py-24 w-full">
      <div className="pl-0 md:pl-6 mb-10 md:mb-20">
        <div className="flex items-center eyebrow text-slate-gray mb-6">
          <span className="eyebrow-dot">•</span> ORGANIZATION VALUES
        </div>
        <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink-black leading-[1.1] max-w-2xl uppercase">
          Why Choose Optiq
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {reasons.map((reason, i) => (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="bg-white border border-black/5 rounded-3xl p-5 sm:p-8 md:p-10 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-mono font-semibold text-optiq-gold uppercase tracking-wider block mb-4">0{i + 1} / Value</span>
              <h3 className="text-xl font-semibold text-ink-black uppercase mb-4 tracking-tight">
                {reason.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-gray leading-relaxed">
                {reason.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
