import { motion } from 'motion/react';

const servicesList = [
  { 
    name: "Web Development", 
    tagline: "Build a high-converting, responsive storefront.",
    spec: "We combine creativity, technology, and innovation to build digital experiences that drive measurable business results. Our solutions are designed to improve efficiency, strengthen customer engagement, and support long-term growth.",
    features: [
      "Responsive UI/UX Development (Vite, Next.js, React)",
      "SEO Compliance & Search Directory Optimization",
      "Performance Audits & Speed Optimization",
      "Headless CMS & Core Architecture Integrations"
    ]
  },
  { 
    name: "Custom Software", 
    tagline: "Streamline operations with tailored software.",
    spec: "Tailored software solutions designed to streamline complex business operations, improve efficiency, and scale your digital capabilities.",
    features: [
      "Custom Workflow Automation Systems",
      "Robust Database Architectures & Optimization",
      "Secure Custom API Integrations",
      "Scalable Enterprise Cloud Architectures"
    ]
  },
  { 
    name: "AI Solutions", 
    tagline: "Unlock intelligence to automate manual work.",
    spec: "Implementing AI automation and intelligent integrations that optimize workflows, improve responsiveness, and unlock new business capabilities.",
    features: [
      "Intelligent Process Automation Setups",
      "Natural Language Processing & Custom Chatbots",
      "AI-Powered Search & Content Orchestration",
      "Smart Telemetry & Predictive Analytics"
    ]
  },
  { 
    name: "Digital Growth", 
    tagline: "Accelerate conversions and scale traffic.",
    spec: "Designing future-ready digital growth strategies, conversion optimization, and continuous improvement paths to maximize business impact.",
    features: [
      "Conversion Rate Optimization (CRO)",
      "Structured Traffic Scaling & Google Maps Parity",
      "Analytics Tag Tracking & Event Auditing",
      "Continuous Dynamic Security Checks & Backups"
    ]
  },
];

export default function Services() {
  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen">
      {/* Header */}
      <div className="mb-20 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">Our Services</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray mb-6">• Capabilities & Solutions</p>
        <p className="text-lg text-slate-gray leading-relaxed font-normal">
          At Optiq Solutions, we empower businesses with innovative digital solutions designed to drive growth and success. 
          Through modern web development, custom software, AI automation, and digital growth strategies, we create 
          impactful experiences that help businesses adapt, scale, and thrive in a rapidly evolving digital world.
        </p>
      </div>

      {/* Grid of Services */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-28">
        {servicesList.map((service, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            key={service.name} 
            className="bg-white border border-black/5 rounded-3xl p-8 sm:p-10 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-mono font-semibold text-optiq-gold uppercase tracking-wider block mb-4">0{index + 1} / Service Pillar</span>
              <h3 className="text-2xl font-semibold text-ink-black uppercase mb-2 tracking-tight">{service.name}</h3>
              <p className="text-sm text-optiq-gold font-medium mb-6 uppercase tracking-wider">{service.tagline}</p>
              
              <p className="text-sm text-slate-gray leading-relaxed mb-8">{service.spec}</p>
              
              <div className="border-t border-black/5 pt-6">
                <span className="text-xs font-bold text-ink-black uppercase tracking-wider block mb-4">Deliverables & Features:</span>
                <ul className="space-y-3">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-slate-gray">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-optiq-gold/10 flex items-center justify-center mt-0.5">
                         <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--color-optiq-gold)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Approach Block */}
      <div className="bg-white border border-black/5 rounded-3xl p-8 sm:p-12 shadow-level-1 text-slate-gray max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2 space-y-6">
            <span className="text-xs font-semibold tracking-wider text-optiq-gold uppercase block">• Our Approach</span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-black uppercase leading-tight">
              Combining Creativity, Technology, and Innovation
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-gray">
              At Optiq Solutions, we combine creativity, technology, and innovation to build digital experiences that drive measurable business results. Our solutions are designed to improve efficiency, strengthen customer engagement, and support long-term growth.
            </p>
          </div>
          <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-canvas-cream/30 border border-black/5 rounded-2xl text-center">
              <span className="block text-2xl font-semibold text-ink-black mb-1">01</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-gray">Creativity</span>
            </div>
            <div className="p-6 bg-canvas-cream/30 border border-black/5 rounded-2xl text-center">
              <span className="block text-2xl font-semibold text-ink-black mb-1">02</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-gray">Technology</span>
            </div>
            <div className="p-6 bg-canvas-cream/30 border border-black/5 rounded-2xl text-center">
              <span className="block text-2xl font-semibold text-ink-black mb-1">03</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-gray">Innovation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
