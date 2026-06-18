import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Filter, Laptop, GraduationCap, Store, Shield } from 'lucide-react';

const metrics = [
  { value: "45+", label: "Active Portals", desc: "Under continuous management and operational audit." },
  { value: "99.99%", label: "Uptime Maintained", desc: "For all custom software and web applications." },
  { value: "< 4 Hours", label: "Average Response Time", desc: "Guaranteed SLA for urgent content and portal updates." },
  { value: "35%+", label: "Avg. Growth Boost", desc: "Increase in business efficiency post-centralization." }
];

interface CaseStudy {
  id: string;
  client: string;
  category: 'Restaurant' | 'Education' | 'Tech';
  sector: string;
  metric: string;
  challenge: string;
  solution: string;
  outcome: string;
  liveLink: string;
  imagePath: string;
}

const cases: CaseStudy[] = [
  { 
    id: 'restaurant',
    client: "Metro Grill Group", 
    category: "Restaurant",
    sector: "Restaurants & Hospitality", 
    metric: "Online Order & Price Match",
    challenge: "Their online ordering pricing was disconnected from the physical register, causing order failures, guest frustration, and revenue loss during high-volume dinner rushes.",
    solution: "Developed a secure middleware integration linking their in-house POS register with their online ordering systems to auto-synchronize menus, prices, and availability in real time.",
    outcome: "Achieved 100% price parity across all digital menus, eliminated rejected orders due to pricing mismatches, and boosted order volume by 35% during peak hours.",
    liveLink: "https://order.metrogrill.com",
    imagePath: "/src/assets/case-studies/restaurant.png"
  },
  { 
    id: 'academy',
    client: "Lumina Preparatory Academy", 
    category: "Education",
    sector: "Education & Academics", 
    metric: "Admissions & Forms Support",
    challenge: "Their legacy registration forms and admissions portal crashed regularly during fall enrollment. PDF links failed on mobile devices, causing parent frustration.",
    solution: "Rebuilt the entire registration workflow on a serverless stack, optimizing application forms for fast mobile load times and caching documents via a global CDN.",
    outcome: "Reduced form submission errors to zero, achieved sub-second mobile page loads, and saved the school administration 40 hours of manual data-entry time per cycle.",
    liveLink: "https://admissions.lumina.edu",
    imagePath: "/src/assets/case-studies/academy.png"
  },
  { 
    id: 'startup',
    client: "Announce Headless Startup", 
    category: "Tech",
    sector: "Technology & SaaS", 
    metric: "Announcement Posting Control",
    challenge: "The marketing team was blocked by development queues. Publishing campaign announcements and landing pages required code commits, slowing growth.",
    solution: "Implemented a headless CMS structure with customized templates, allowing the marketing team to safely edit and publish content without developer intervention.",
    outcome: "Reduced campaign launch times from weeks to minutes, saved 15+ developer hours per week, and eliminated the announcement posting bottleneck.",
    liveLink: "https://announcements.announce.io",
    imagePath: "/src/assets/case-studies/startup.png"
  },
];

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  name: string;
  company: string;
  imagePath: string;
  logo: React.ReactNode;
}

const testimonials: Testimonial[] = [
  {
    id: 'siddharth',
    quote: "Optiq Solutions completely transformed how we manage our digital presence. Their POS-to-web menu syncing has saved us from pricing desyncs and billing errors.",
    name: "Siddharth Mehta",
    author: "Operations Director",
    company: "Metro Grill Group",
    imagePath: "/src/assets/testimonials/siddharth.jpg",
    logo: (
      <svg className="h-5 w-auto text-slate-gray inline-block" viewBox="0 0 160 40" fill="currentColor">
        <path d="M10 10 L25 10 L20 30 L5 30 Z" />
        <text x="32" y="24" fontFamily="sans-serif" fontWeight="bold" fontSize="11" letterSpacing="0.5">METRO GRILL</text>
      </svg>
    )
  },
  {
    id: 'clara',
    quote: "The admissions portal transition was seamless. Parents found the serverless forms lightning fast, and our administrative staff saved hours of double data input.",
    name: "Dr. Clara Harris",
    author: "Head of Admissions",
    company: "Lumina Academy",
    imagePath: "/src/assets/testimonials/clara.jpg",
    logo: (
      <svg className="h-5 w-auto text-slate-gray inline-block" viewBox="0 0 160 40" fill="currentColor">
        <circle cx="12" cy="18" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
        <polygon points="12,13 15,20 9,20" />
        <text x="26" y="22" fontFamily="sans-serif" fontWeight="bold" fontSize="11" letterSpacing="0.5">LUMINA ACADEMY</text>
      </svg>
    )
  },
  {
    id: 'sarah',
    quote: "With Optiq, our marketing team no longer waits for development cycles to make minor announcements. Our content publishing pipeline is completely self-managed.",
    name: "Sarah Jenkins",
    author: "VP of Marketing",
    company: "Announce.io",
    imagePath: "/src/assets/testimonials/sarah.jpg",
    logo: (
      <svg className="h-5 w-auto text-slate-gray inline-block" viewBox="0 0 140 40" fill="currentColor">
        <rect x="5" y="8" width="14" height="14" rx="3" />
        <circle cx="12" cy="15" r="2.5" fill="white" />
        <text x="24" y="20" fontFamily="sans-serif" fontWeight="bold" fontSize="11" letterSpacing="0.5">ANNOUNCE</text>
      </svg>
    )
  }
];

export default function Work() {
  const [filter, setFilter] = useState<'All' | 'Restaurant' | 'Education' | 'Tech'>('All');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [avatarErrors, setAvatarErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors(prev => ({ ...prev, [id]: true }));
  };

  const handleAvatarError = (id: string) => {
    setAvatarErrors(prev => ({ ...prev, [id]: true }));
  };

  const filteredCases = cases.filter(c => filter === 'All' || c.category === filter);

  // Custom text-based browser mockups for default display
  const renderBrowserMockup = (id: string, liveLink: string) => {
    return (
      <div className="w-full flex flex-col border border-black/10 rounded-2xl overflow-hidden shadow-sm bg-white font-mono text-[10px]">
        {/* Browser Top bar */}
        <div className="bg-soft-bone px-4 py-2.5 flex items-center gap-2 border-b border-black/5">
          <div className="flex gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
          </div>
          <div className="flex-1 bg-white border border-black/5 rounded-md py-1 px-3 text-slate-gray flex items-center justify-between text-[9px]">
            <span>{liveLink}</span>
            <span className="opacity-40">🔒 Secure</span>
          </div>
        </div>
        
        {/* Browser viewport */}
        <div className="h-44 sm:h-52 p-4 bg-canvas-cream/30 flex flex-col justify-between relative overflow-hidden">
          {id === 'restaurant' && (
            <>
              <div className="flex justify-between items-center border-b border-black/5 pb-2 text-[8px] font-bold text-ink-black">
                <div className="flex items-center gap-1"><Store className="w-3.5 h-3.5 text-optiq-gold-dark" /> METRO GRILL</div>
                <div className="flex gap-3">MENU • CART (1)</div>
              </div>
              <div className="my-auto space-y-2.5">
                <div className="bg-green-100/50 border border-green-200 text-green-800 text-[8px] font-bold px-2 py-1 rounded-md inline-block">
                  ✓ REAL-TIME POS REGISTER SYNCHRONIZED
                </div>
                <div className="space-y-1 text-slate-gray text-[9px]">
                  <div className="flex justify-between border-b border-black/5 pb-1">
                    <span>Truffle Ribeye Steak</span>
                    <span className="font-bold text-ink-black">₹1,450.00</span>
                  </div>
                  <div className="flex justify-between border-b border-black/5 pb-1">
                    <span>Signature Caesar Salad</span>
                    <span className="font-bold text-ink-black">₹480.00</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between text-[8px] opacity-65">
                <span>Database Cache: OK</span>
                <span>Active Channel: POS Middleware</span>
              </div>
            </>
          )}

          {id === 'academy' && (
            <>
              <div className="flex justify-between items-center border-b border-black/5 pb-2 text-[8px] font-bold text-ink-black">
                <div className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5 text-optiq-gold-dark" /> LUMINA ACADEMY</div>
                <div className="flex gap-3">ADMISSIONS • CONTACT</div>
              </div>
              <div className="my-auto space-y-2.5">
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[8px] font-bold px-2 py-1 rounded-md inline-block">
                  ⚡ SERVERLESS FORMS / MOBILE UX OPTIMIZED
                </div>
                <div className="space-y-1.5">
                  <div className="h-4 bg-white border border-black/5 rounded-md px-2 flex items-center text-slate-gray">Intake Form: Candidate Name</div>
                  <div className="h-4 bg-white border border-black/5 rounded-md px-2 flex items-center text-slate-gray">Intake Form: Email Address</div>
                </div>
              </div>
              <div className="flex justify-between text-[8px] opacity-65">
                <span>CDN Cache Status: HIT</span>
                <span>Form Endpoint: Serverless API</span>
              </div>
            </>
          )}

          {id === 'startup' && (
            <>
              <div className="flex justify-between items-center border-b border-black/5 pb-2 text-[8px] font-bold text-ink-black">
                <div className="flex items-center gap-1"><Laptop className="w-3.5 h-3.5 text-optiq-gold-dark" /> ANNOUNCE CORE</div>
                <div className="flex gap-3">DASHBOARD • SETTINGS</div>
              </div>
              <div className="my-auto space-y-2.5">
                <div className="bg-blue-50 border border-blue-200 text-blue-800 text-[8px] font-bold px-2 py-1 rounded-md inline-block">
                  🔒 HEADLESS CONTENT CONTROL / EDIT QUEUE BYPASS
                </div>
                <div className="flex gap-2 text-slate-gray">
                  <div className="flex-1 bg-white border border-black/5 rounded-md p-1.5">
                    <span className="font-bold block text-ink-black mb-1">DRAFT ARTICLE</span>
                    "Launch Campaign Announcement"
                  </div>
                  <div className="w-16 bg-white border border-black/5 rounded-md p-1.5 flex flex-col justify-between items-center">
                    <span className="text-[7px] text-center">Status</span>
                    <span className="text-[7px] bg-green-500 text-white font-bold px-1 rounded">LIVE</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between text-[8px] opacity-65">
                <span>Headless CMS Stack: OK</span>
                <span>Pipeline Sync: Sub-second</span>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen">
      
      {/* Page Title & Intro */}
      <div className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end border-b border-black/10 pb-10">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">Our Work</h1>
          <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray">• Proven Impact & Metrics</p>
        </div>

        {/* Filter Navigation */}
        <div className="mt-8 md:mt-0 flex items-center bg-white/60 p-1.5 border border-black/5 rounded-full self-start">
          {(['All', 'Restaurant', 'Education', 'Tech'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${filter === cat ? 'bg-ink-black text-white shadow-sm' : 'text-slate-gray hover:text-ink-black'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
        {metrics.map((metric, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            key={metric.label}
            className="bg-white border border-black/5 rounded-2xl p-6 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300"
          >
            <div className="text-3xl sm:text-4xl font-semibold text-optiq-gold mb-2 font-mono">{metric.value}</div>
            <div className="text-xs uppercase tracking-wider font-bold text-ink-black mb-2">{metric.label}</div>
            <p className="text-xs sm:text-sm text-slate-gray leading-relaxed">{metric.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Case Studies Section */}
      <div className="mb-28">
        <h2 className="text-xl sm:text-2xl font-semibold text-ink-black uppercase mb-10 tracking-tight border-b border-black/5 pb-4">
          Case Studies
        </h2>
        
        <div className="grid grid-cols-1 gap-16">
          <AnimatePresence mode="popLayout">
            {filteredCases.map((c, i) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                key={c.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white border border-black/5 rounded-[32px] p-8 sm:p-10 shadow-level-1 relative hover:shadow-level-2 transition-shadow duration-300 items-center"
              >
                {/* Visual Screenshot / Mockup Grid */}
                <div className="lg:col-span-5 w-full flex flex-col justify-center">
                  {!imgErrors[c.id] ? (
                    <img 
                      src={c.imagePath} 
                      alt={`${c.client} Screenshot`}
                      onError={() => handleImageError(c.id)}
                      className="w-full object-cover rounded-2xl shadow-sm border border-black/5 max-h-52 sm:max-h-60"
                    />
                  ) : (
                    renderBrowserMockup(c.id, c.liveLink)
                  )}
                </div>

                {/* Case Info Grid */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-ink-black uppercase mb-1.5">{c.client}</h3>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-slate-gray bg-canvas-cream px-3 py-1 rounded-full inline-block">
                        Sector: {c.sector}
                      </span>
                    </div>
                    
                    <a 
                      href={c.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-optiq-gold-dark hover:text-ink-black transition-colors self-start border border-optiq-gold/30 hover:border-ink-black rounded-full px-4 py-2 bg-lifted-cream cursor-pointer"
                    >
                      Live Site
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-gray border-t border-black/5 pt-6">
                    <div className="border-l-2 border-optiq-gold pl-4">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-ink-black block mb-2">The Challenge</span>
                      <p className="leading-relaxed">{c.challenge}</p>
                    </div>
                    <div className="border-l-2 border-optiq-gold pl-4">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-ink-black block mb-2">The Solution</span>
                      <p className="leading-relaxed">{c.solution}</p>
                    </div>
                    <div className="border-l-2 border-optiq-gold pl-4">
                      <span className="text-[10px] uppercase tracking-wider font-bold text-ink-black block mb-2">The Outcome</span>
                      <p className="leading-relaxed text-ink-black font-semibold">{c.outcome}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Testimonials Section */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold text-ink-black uppercase mb-10 tracking-tight border-b border-black/5 pb-4">
          Client Feedback
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              key={t.id}
              className="bg-white border border-black/5 rounded-[24px] p-6 shadow-level-1 hover:shadow-level-2 transition-shadow duration-300 flex flex-col justify-between min-h-[280px]"
            >
              <p className="text-xs sm:text-sm text-slate-gray italic mb-6 leading-relaxed">
                "{t.quote}"
              </p>
              
              <div className="border-t border-black/5 pt-4 flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  {/* User Avatar with dynamic upload check */}
                  {!avatarErrors[t.id] ? (
                    <img
                      src={t.imagePath}
                      alt={t.name}
                      onError={() => handleAvatarError(t.id)}
                      className="w-10 h-10 rounded-full object-cover shrink-0 border border-black/5 bg-soft-bone"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#DFB269] to-[#B0833E] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                  <div>
                    <div className="text-xs uppercase tracking-wider font-bold text-ink-black leading-none mb-1">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-wider font-semibold text-slate-gray leading-none">{t.author}</div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-[9px] uppercase tracking-widest text-slate-gray/70">Affiliation:</span>
                  {t.logo}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
