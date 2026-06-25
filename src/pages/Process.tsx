import { motion } from 'motion/react';
import AnimatedContent from "../components/AnimatedContent";

const steps = [
  { 
    num: "01", 
    phase: "Digital Audit", 
    desc: "We catalog every domain name, hosting provider, lead form, and social listing your business owns to build a clear record of your digital footprint.",
    tasks: [
      "Complete scan of active DNS records and registrar credentials.",
      "Identification of all hosting providers and server locations.",
      "Inventory of online contact forms, maps listings, and social handles.",
      "Security analysis of current SSL/TLS configurations."
    ]
  },
  { 
    num: "02", 
    phase: "Centralized Management", 
    desc: "We bring your billing, domain registrations, and credentials under secure care, preventing downtime and domain expirations.",
    tasks: [
      "Secure aggregation of all administrator credentials in an encrypted vault.",
      "Setting up automated alert systems for domains approaching renewal.",
      "Consolidation of developer bills into a single invoice pathway.",
      "Configuring DNS failovers to reduce unexpected service interruptions."
    ]
  },
  { 
    num: "03", 
    phase: "Daily Verification", 
    desc: "We test your website daily to verify that contact forms, booking links, and checkouts function perfectly without errors.",
    tasks: [
      "Automated hourly tests of online contact and lead forms.",
      "Simulated checkout/booking run-throughs to verify payment pipelines.",
      "Link validation checking for broken links or media assets.",
      "Uptime tracking with real-time notifications to engineering teams."
    ]
  },
  { 
    num: "04", 
    phase: "On-Demand Updates", 
    desc: "When menus, prices, hours, or announcements change, simply notify us and we publish the updates immediately.",
    tasks: [
      "Changes to menu pricing, item listings, or office hours.",
      "Deploying promotional banners, landing pages, or event listings.",
      "Publishing text posts, news releases, or staff additions.",
      "Direct verification by a senior manager before deployment goes live."
    ]
  }
];

const timelineDays = [
  { day: "Day 1", title: "Discovery & Credentials Handover", desc: "Introductory briefing. Secure capture of necessary server logins and domain administration details." },
  { day: "Day 3", title: "Digital Footprint Mapping", desc: "Detailed analysis of your site assets, DNS configurations, and digital integrations is performed." },
  { day: "Day 5", title: "Vault Guard Initialization", desc: "Accounts are centralized under secure vault management, auto-renewals are confirmed, and billing paths are clean." },
  { day: "Day 7", title: "Live Auditing Activation", desc: "Programmatic testing scripts start running. Direct communication channel is established and active." }
];

export default function Process() {
  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen overflow-x-hidden">
      <div className="mb-20">
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">Our Process</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray">• Standard Operational Procedure</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left timeline path */}
        <div className="lg:col-span-8 relative border-l border-black/10 ml-3 sm:ml-4 md:ml-8 pl-6 sm:pl-8 md:pl-20 py-8">
          {steps.map((step, i) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              key={step.num}
              className="mb-20 sm:mb-24 relative bg-white border border-black/5 rounded-2xl p-8 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300"
            >
              <div className="absolute -left-[30px] sm:-left-[38px] md:-left-[86px] top-9 w-3 h-3 bg-optiq-gold rounded-full"></div>
              
              <div className="flex flex-col md:flex-row gap-4 sm:gap-6 md:gap-8 items-start">
                <span className="text-xl sm:text-2xl font-semibold text-optiq-gold flex-shrink-0 font-mono">{step.num} /</span>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-ink-black uppercase tracking-tight mb-3">{step.phase}</h3>
                  <p className="text-sm sm:text-base text-slate-gray leading-relaxed mb-6">{step.desc}</p>
                  
                  <div className="border-t border-black/5 pt-4">
                    <span className="text-xs uppercase tracking-wider font-bold text-ink-black block mb-3">Key Deliverables:</span>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-gray">
                      {step.tasks.map((task, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-optiq-gold mt-0.5">•</span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div className="absolute -left-[6px] bottom-0 w-3 h-3 rounded-full bg-slate-gray/30"></div>
        </div>

        {/* Right onboarding details */}
        <div className="lg:col-span-4 space-y-8">
          <AnimatedContent
            distance={50}
            direction="vertical"
            duration={0.6}
            className="bg-white border border-black/5 rounded-3xl p-8 shadow-level-1"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-ink-black uppercase tracking-tight mb-6 border-b border-black/5 pb-4">
              7-Day Onboarding
            </h3>
            <div className="space-y-6">
              {timelineDays.map((item, idx) => (
                <div key={idx} className="relative pl-6 border-l border-optiq-gold/30">
                  <div className="absolute -left-1 top-1.5 w-2 h-2 rounded-full bg-optiq-gold"></div>
                  <span className="text-xs font-mono font-semibold uppercase text-optiq-gold block mb-1">{item.day}</span>
                  <h4 className="text-sm font-semibold text-ink-black mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-gray leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedContent>
        </div>
      </div>
    </div>
  );
}
