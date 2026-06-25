import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Monitor, Smartphone, Search, Send, Terminal, Sliders, 
  Cpu, Database, Sparkles, TrendingUp, Gauge, Code, 
  Globe, Play, CheckCircle, ArrowRight 
} from 'lucide-react';

const servicesList = [
  { 
    name: "Web Development", 
    tagline: "High-converting, responsive storefronts.",
    spec: "We combine layout design, search visibility, and blazing-fast loading speeds to build web experiences that drive business results."
  },
  { 
    name: "Custom Software", 
    tagline: "Streamline operations with tailored software.",
    spec: "Bespoke database designs, custom middleware integrations, and automated pipelines that connect your in-house systems to the web."
  },
  { 
    name: "AI Solutions", 
    tagline: "Unlock intelligence to automate manual work.",
    spec: "Configuring intelligent agents, custom language engines, and automated validation scripts that audit your system state 24/7."
  },
  { 
    name: "Digital Growth", 
    tagline: "Accelerate conversions and scale traffic.",
    spec: "Structured optimization campaigns, conversion analysis, analytics tag tracking, and local SEO integrations to capture search demand."
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(0);

  // Web Dev State
  const [auditProgress, setAuditProgress] = useState(62);
  const [auditRunning, setAuditRunning] = useState(false);
  const [auditStep, setAuditStep] = useState("Ready to analyze");
  const [seoSearchQuery, setSeoSearchQuery] = useState("digital growth services");
  const [seoRankedTest, setSeoRankedTest] = useState(false);
  const [reflowWidth, setReflowWidth] = useState(100); // percentage

  // Custom Software State
  const [apiPath, setApiPath] = useState('GET /api/v1/health');
  const [apiConsoleOutput, setApiConsoleOutput] = useState('// Console idle. Select an endpoint and run.');
  const [apiLoading, setApiLoading] = useState(false);

  // AI Solutions State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { sender: 'bot', text: 'Hello! I am a simulated Optiq Assistant. Ask me something about our operations.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Digital Growth State
  const [traffic, setTraffic] = useState(15000);
  const [aov, setAov] = useState(1500); // average order value in INR

  // Web Dev Audit script
  const runAudit = () => {
    if (auditRunning) return;
    setAuditRunning(true);
    setAuditProgress(45);
    setAuditStep("Initializing lighthouse agent...");
    
    const steps = [
      { p: 58, s: "Auditing document tree structure..." },
      { p: 72, s: "Validating caching policies and headers..." },
      { p: 89, s: "Checking image sizing and modern formats..." },
      { p: 99, s: "Audit complete. 100% PageSpeed Uptime!" }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setAuditProgress(step.p);
        setAuditStep(step.s);
        if (idx === steps.length - 1) {
          setAuditRunning(false);
        }
      }, (idx + 1) * 600);
    });
  };

  // API Call Simulator
  const executeApiCall = () => {
    setApiLoading(true);
    setApiConsoleOutput(`$ curl -X ${apiPath.split(' ')[0]} https://api.optiq.io${apiPath.split(' ')[1]}`);
    
    setTimeout(() => {
      setApiLoading(false);
      if (apiPath.includes('health')) {
        setApiConsoleOutput(prev => prev + `\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "status": "operational",\n  "uptime": "99.998%",\n  "dbConnection": "healthy",\n  "latency": "6ms"\n}`);
      } else if (apiPath.includes('sync-pos')) {
        setApiConsoleOutput(prev => prev + `\n\nHTTP/1.1 201 Created\nContent-Type: application/json\n\n{\n  "event": "POS_MENU_SYNC",\n  "syncedRecords": 142,\n  "priceMismatchesResolved": 17,\n  "status": "success",\n  "duration": "142ms"\n}`);
      } else {
        setApiConsoleOutput(prev => prev + `\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n  "activeManagedAccounts": 45,\n  "uptimeSLA": "99.99%",\n  "averageResponseTime": "1.8hrs",\n  "date": "${new Date().toISOString().split('T')[0]}"\n}`);
      }
    }, 800);
  };

  // Chatbot Assistant simulation
  const handleBotChat = (promptText: string) => {
    if (isTyping) return;
    const newMsgs = [...chatMessages, { sender: 'user' as const, text: promptText }];
    setChatMessages(newMsgs);
    setIsTyping(true);

    setTimeout(() => {
      let reply = "";
      if (promptText.includes("SLA")) {
        reply = "We guarantee a response SLA of under 2 hours for all standard tickets, and 15 minutes for critical production issues like database disconnects.";
      } else if (promptText.includes("guarantee")) {
        reply = "Our 7-day onboarding guarantee lets you try our active digital stewardship risk-free. If we don't map and secure your credentials, or sync listings in 7 days, you get a full refund.";
      } else {
        reply = "Yes! We support Next.js, React/Vite, Headless WordPress, Shopify, custom node backends, and many serverless database architectures.";
      }
      setChatMessages([...newMsgs, { sender: 'bot' as const, text: reply }]);
      setIsTyping(false);
    }, 1000);
  };

  // ROI Calculator Math
  const baseRevenue = traffic * 0.01 * aov; // 1% CR
  const optiqRevenue = traffic * 0.0135 * aov; // 1.35% CR (+35% boost)
  const monthlyLift = optiqRevenue - baseRevenue;

  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen overflow-x-hidden">
      {/* Header */}
      <div className="mb-16 max-w-4xl">
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">Our Capabilities</h1>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray mb-6">• Real-World Digital Sandbox</p>
        <p className="text-lg text-slate-gray leading-relaxed font-normal">
          Instead of generic marketing text and static checklists, we demonstrate our engineering capability in real time. 
          Use the interactive dashboards below to preview how we optimize speed, execute serverless syncs, monitor system integrity, and drive growth.
        </p>
      </div>

      {/* Main Interactive Showcase Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-28">
        
        {/* Navigation Sidebar/Top Bar */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6">
          
          {/* Mobile swipe chips, Desktop vertical drawer list */}
          <div className="flex flex-row lg:flex-col overflow-x-auto gap-3 pb-4 lg:pb-0 scrollbar-none snap-x snap-mandatory">
            {servicesList.map((service, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={service.name}
                  onClick={() => setActiveTab(idx)}
                  className={`snap-start text-left px-6 py-5 rounded-2xl border transition-all duration-300 cursor-pointer min-w-[200px] lg:min-w-0 ${
                    active 
                      ? 'bg-ink-black text-white border-ink-black shadow-level-2 scale-[1.01]' 
                      : 'bg-white text-slate-gray hover:text-ink-black border-black/5 hover:border-black/15 shadow-level-1'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-semibold block mb-1.5 uppercase ${active ? 'text-optiq-gold' : 'text-slate-gray/60'}`}>
                    Pillar 0{idx + 1}
                  </span>
                  <h3 className={`text-lg font-bold uppercase tracking-tight mb-1 ${active ? 'text-white' : 'text-ink-black'}`}>
                    {service.name}
                  </h3>
                  <p className={`text-xs leading-relaxed line-clamp-2 ${active ? 'text-white/70' : 'text-slate-gray'}`}>
                    {service.tagline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Spec details below nav */}
          <div className="bg-white border border-black/5 rounded-3xl p-6 sm:p-8 shadow-level-1">
            <span className="text-xs font-semibold text-optiq-gold uppercase tracking-wider block mb-3">• Operational Focus</span>
            <h4 className="text-md font-bold text-ink-black uppercase mb-2 tracking-tight">
              {servicesList[activeTab].tagline}
            </h4>
            <p className="text-xs sm:text-sm text-slate-gray leading-relaxed mb-6">
              {servicesList[activeTab].spec}
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-optiq-gold-dark hover:text-ink-black transition-colors cursor-pointer group">
              <span>Initiate service consultation</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>

        {/* Dynamic Sandbox Display Board */}
        <div className="lg:col-span-8 bg-white border border-black/5 rounded-[32px] p-4 sm:p-8 md:p-10 shadow-level-2 min-h-[500px] flex flex-col justify-between overflow-hidden relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex-1 flex flex-col justify-between"
            >
              
              {/* Tab 0: Web Development */}
              {activeTab === 0 && (
                <div className="space-y-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold uppercase text-ink-black mb-1.5 flex items-center gap-2">
                      <Code className="w-5 h-5 text-optiq-gold-dark" /> Web Engineering Sandbox
                    </h3>
                    <p className="text-xs text-slate-gray">Verify how we optimize performance, responsiveness, and SEO rank.</p>
                  </div>

                  {/* Sandbox content grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                    
                    {/* Performance speed check widget */}
                    <div className="bg-canvas-cream/40 border border-black/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] uppercase font-bold text-ink-black">Speed Metric Audit</span>
                        <span className="text-[10px] font-mono text-slate-gray">{auditStep}</span>
                      </div>
                      
                      <div className="flex items-center gap-4 my-2">
                        <div className="relative w-16 h-16 flex items-center justify-center rounded-full border-[3px] border-optiq-gold/20">
                          <span className="text-lg font-mono font-bold text-ink-black">{auditProgress}</span>
                          <div 
                            className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-optiq-gold animate-spin" 
                            style={{ animationDuration: '3s', display: auditRunning ? 'block' : 'none' }}
                          ></div>
                        </div>
                        <div>
                          <div className="text-xs font-bold text-ink-black uppercase">Core Web Vitals</div>
                          <div className="text-[11px] text-slate-gray leading-tight">Fast load lowers bounce rates on mobile grids.</div>
                        </div>
                      </div>

                      <button
                        onClick={runAudit}
                        disabled={auditRunning}
                        className="mt-4 w-full bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-2.5 rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" /> Run Speed Audit
                      </button>
                    </div>

                    {/* Google rank simulation widget */}
                    <div className="bg-canvas-cream/40 border border-black/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-[10px] uppercase font-bold text-ink-black">Live Google Maps / SERP Check</span>
                          <span className="text-[9px] bg-green-100 text-green-700 font-bold px-1.5 py-0.5 rounded">SEO Status OK</span>
                        </div>
                        
                        <div className="bg-white border border-black/5 rounded-lg py-1 px-2.5 flex items-center justify-between text-[11px] mb-3">
                          <span className="text-slate-gray">{seoSearchQuery}</span>
                          <Search className="w-3.5 h-3.5 text-slate-gray/60" />
                        </div>
                        
                        <div className="text-[10px] bg-white border border-black/5 rounded-lg p-2.5 font-mono space-y-1.5 h-20 overflow-y-auto">
                          {seoRankedTest ? (
                            <div className="animate-fade-in">
                              <span className="text-blue-600 font-semibold block text-[11px]">1. Optiq Digital Solutions</span>
                              <span className="text-green-700 block text-[9px]">https://optiq.solutions</span>
                              <span className="text-slate-gray block text-[9px] line-clamp-1">Providing direct support and custom software integrations for modern enterprise...</span>
                            </div>
                          ) : (
                            <div className="text-slate-gray/40 text-center py-3">Click trigger below to verify rank</div>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={() => setSeoRankedTest(true)}
                        className="mt-3 w-full bg-white hover:bg-slate-50 text-ink-black border border-black/10 text-xs font-semibold py-2.5 rounded-xl transition-all uppercase tracking-wider cursor-pointer"
                      >
                        Test SEO Visibility
                      </button>
                    </div>
                  </div>

                  {/* Responsive viewport layout reflower mockup */}
                  <div className="bg-canvas-cream/40 border border-black/5 rounded-2xl p-4 sm:p-5">
                    <div className="flex justify-between items-center mb-4 text-[10px]">
                      <span className="uppercase font-bold text-ink-black">Fluid Breakpoint Simulator</span>
                      <span className="font-mono text-slate-gray">Viewport: {reflowWidth}% width</span>
                    </div>

                    <div className="w-full bg-white border border-black/5 rounded-xl p-3 mb-4 overflow-hidden">
                      <div 
                        className="transition-all duration-500 bg-soft-bone rounded-lg p-3 mx-auto"
                        style={{ width: `${reflowWidth}%`, maxWidth: '100%', minWidth: '240px' }}
                      >
                        <div className="flex justify-between items-center border-b border-black/5 pb-2 text-[9px] font-bold">
                          <span>OPTIQ</span>
                          <span className="text-[8px] opacity-65">MENU</span>
                        </div>
                        
                        {/* Dynamic fluid grid changing structure based on container size */}
                        <div className={`mt-3 grid gap-2 ${reflowWidth > 65 ? 'grid-cols-3' : 'grid-cols-1'}`}>
                          <div className="bg-white border border-black/5 p-2 rounded text-[8px] text-center shadow-sm">
                            <span className="font-bold block">01 / FAST</span> Speed Audit Setup
                          </div>
                          <div className="bg-white border border-black/5 p-2 rounded text-[8px] text-center shadow-sm">
                            <span className="font-bold block">02 / SEO</span> Core Schema tag
                          </div>
                          <div className="bg-white border border-black/5 p-2 rounded text-[8px] text-center shadow-sm">
                            <span className="font-bold block">03 / FLOW</span> Flex Reflow Grid
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <Sliders className="w-4 h-4 text-slate-gray/60" />
                      <input 
                        type="range" 
                        min="50" 
                        max="100" 
                        value={reflowWidth}
                        onChange={(e) => setReflowWidth(Number(e.target.value))}
                        className="flex-1 h-1.5 bg-black/10 rounded-lg appearance-none cursor-pointer accent-optiq-gold-dark"
                      />
                      <span className="text-xs font-mono w-10 text-right">{reflowWidth}%</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 1: Custom Software */}
              {activeTab === 1 && (
                <div className="space-y-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold uppercase text-ink-black mb-1.5 flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-optiq-gold-dark" /> Middleware & API Simulator
                    </h3>
                    <p className="text-xs text-slate-gray">Test client-server connection endpoints and index query times.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch flex-1">
                    
                    {/* Live API Console */}
                    <div className="bg-ink-black text-[#81A18B] font-mono text-xs rounded-2xl p-4 sm:p-5 shadow-inner border border-white/5 flex flex-col justify-between min-h-[260px]">
                      <div>
                        <div className="flex justify-between items-center text-[9px] text-white/40 pb-2.5 border-b border-white/5 mb-3">
                          <span>Developer Server Endpoint</span>
                          <span className="text-green-400">● LIVE CONNECTION</span>
                        </div>
                        
                        {/* Selector for API Paths */}
                        <div className="flex gap-2 mb-3">
                          {['GET /api/v1/health', 'POST /api/v1/sync-pos', 'GET /api/v1/metrics'].map(path => (
                            <button
                              key={path}
                              onClick={() => setApiPath(path)}
                              className={`text-[9px] px-2 py-1 rounded cursor-pointer ${apiPath === path ? 'bg-white/10 text-white font-bold' : 'text-white/40 hover:text-white/60 bg-transparent'}`}
                            >
                              {path.split('/')[3]}
                            </button>
                          ))}
                        </div>

                        <pre className="whitespace-pre-wrap leading-relaxed overflow-y-auto max-h-[140px] text-[10px]">
                          {apiConsoleOutput}
                        </pre>
                      </div>

                      <button
                        onClick={executeApiCall}
                        disabled={apiLoading}
                        className="mt-4 w-full bg-white hover:bg-canvas-cream text-ink-black text-xs font-semibold py-2.5 rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {apiLoading ? 'Processing Request...' : 'Execute Call'}
                      </button>
                    </div>

                    {/* Database Query Performance Benchmark */}
                    <div className="bg-canvas-cream/40 border border-black/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-ink-black block mb-4">Index Response Latency (p95)</span>
                        
                        <div className="space-y-5 py-2">
                          {/* Legacy row */}
                          <div>
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="text-slate-gray">Legacy Database (Standard API queries)</span>
                              <span className="font-bold text-red-500">180 ms</span>
                            </div>
                            <div className="w-full bg-black/5 h-3 rounded-full overflow-hidden">
                              <div className="bg-red-400 h-full rounded-full" style={{ width: '90%' }}></div>
                            </div>
                          </div>

                          {/* Optiq row */}
                          <div>
                            <div className="flex justify-between text-xs mb-1.5">
                              <span className="text-ink-black font-semibold">Optiq Solutions (Redis Cache + Indexing)</span>
                              <span className="font-bold text-optiq-gold-dark">8 ms</span>
                            </div>
                            <div className="w-full bg-black/5 h-3 rounded-full overflow-hidden">
                              <div className="bg-optiq-gold-dark h-full rounded-full" style={{ width: '5%' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-3 bg-white border border-black/5 rounded-xl text-center text-[11px] text-slate-gray leading-snug">
                        ⚡ <strong>95% Latency Drop</strong> enables rapid page loads, reducing checkout drop-offs.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: AI Solutions */}
              {activeTab === 2 && (
                <div className="space-y-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold uppercase text-ink-black mb-1.5 flex items-center gap-2">
                      <Cpu className="w-5 h-5 text-optiq-gold-dark" /> Intelligent Automation Sandbox
                    </h3>
                    <p className="text-xs text-slate-gray">Audit serverless tasks and test chatbot conversational reasoning.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch flex-1">
                    
                    {/* Live conversational interface */}
                    <div className="bg-canvas-cream/40 border border-black/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between h-[340px]">
                      <div className="overflow-y-auto space-y-2.5 flex-1 pr-1 scrollbar-none text-[11px]">
                        {chatMessages.map((msg, idx) => (
                          <div 
                            key={idx} 
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                              msg.sender === 'user' 
                                ? 'bg-ink-black text-white rounded-br-none' 
                                : 'bg-white text-slate-gray border border-black/5 rounded-bl-none shadow-sm'
                            }`}>
                              {msg.text}
                            </div>
                          </div>
                        ))}
                        {isTyping && (
                          <div className="flex justify-start">
                            <div className="bg-white text-slate-gray border border-black/5 rounded-xl rounded-bl-none px-3 py-2 shadow-sm font-mono text-[9px] animate-pulse">
                              Typing response...
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Quick prompt buttons */}
                      <div className="mt-3 border-t border-black/5 pt-3 space-y-2">
                        <span className="text-[9px] uppercase font-bold text-slate-gray block">Select a testing query:</span>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            onClick={() => handleBotChat("What is the response SLA?")}
                            className="text-[9px] bg-white hover:bg-slate-50 border border-black/10 text-ink-black px-2.5 py-1.5 rounded-lg cursor-pointer"
                          >
                            Response SLA?
                          </button>
                          <button
                            onClick={() => handleBotChat("Is there an onboarding guarantee?")}
                            className="text-[9px] bg-white hover:bg-slate-50 border border-black/10 text-ink-black px-2.5 py-1.5 rounded-lg cursor-pointer"
                          >
                            7-Day Guarantee?
                          </button>
                          <button
                            onClick={() => handleBotChat("Which frameworks do you support?")}
                            className="text-[9px] bg-white hover:bg-slate-50 border border-black/10 text-ink-black px-2.5 py-1.5 rounded-lg cursor-pointer"
                          >
                            Supported Stacks?
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Automated validation logs */}
                    <div className="bg-ink-black text-[#D1CDC7] font-mono text-[10px] rounded-2xl p-4 sm:p-5 border border-white/5 flex flex-col justify-between min-h-[220px]">
                      <div>
                        <div className="flex justify-between items-center text-[9px] text-white/40 pb-2 border-b border-white/5 mb-3">
                          <span>Continuous Cron Validator</span>
                          <span className="text-yellow-400 animate-pulse">● RUNNING TESTS</span>
                        </div>
                        
                        <div className="space-y-2 max-h-[160px] overflow-y-auto">
                          <div className="flex items-start gap-2">
                            <span className="text-green-400 font-bold shrink-0">✓</span>
                            <span>DNS Registrations and SSL Renewal: checked (expires in 282 days)</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-green-400 font-bold shrink-0">✓</span>
                            <span>Contact Form Submission validation: response 200 OK via serverless route</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-green-400 font-bold shrink-0">✓</span>
                            <span>Checkout pipeline simulated: verified stripe transaction keys</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-green-400 font-bold shrink-0">✓</span>
                            <span>CDN Edge cache purge check: hit rate at 94.2%</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[9px] text-white/40 border-t border-white/5 pt-3.5 mt-2">
                        Systems checked automatically every hour. Zero-downtime assurance.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Digital Growth */}
              {activeTab === 3 && (
                <div className="space-y-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold uppercase text-ink-black mb-1.5 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-optiq-gold-dark" /> Conversion & Growth ROI Calculator
                    </h3>
                    <p className="text-xs text-slate-gray">Calculate your estimated revenue growth with Optiq's speed and conversion optimizations.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch flex-1">
                    
                    {/* Range inputs for calculator */}
                    <div className="bg-canvas-cream/40 border border-black/5 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-5">
                      {/* Traffic slider */}
                      <div>
                        <div className="flex justify-between text-xs font-bold text-ink-black mb-1">
                          <span>Monthly Website Traffic</span>
                          <span className="font-mono text-optiq-gold-dark">{traffic.toLocaleString()} visits</span>
                        </div>
                        <input 
                          type="range" 
                          min="2000" 
                          max="100000" 
                          step="2000"
                          value={traffic}
                          onChange={(e) => setTraffic(Number(e.target.value))}
                          className="w-full h-1.5 bg-black/10 rounded-lg appearance-none cursor-pointer accent-optiq-gold-dark"
                        />
                        <span className="text-[10px] text-slate-gray block mt-1">Average user visits per month.</span>
                      </div>

                      {/* AOV slider */}
                      <div>
                        <div className="flex justify-between text-xs font-bold text-ink-black mb-1">
                          <span>Average Order Value</span>
                          <span className="font-mono text-optiq-gold-dark">₹{aov.toLocaleString()}</span>
                        </div>
                        <input 
                          type="range" 
                          min="100" 
                          max="10000" 
                          step="100"
                          value={aov}
                          onChange={(e) => setAov(Number(e.target.value))}
                          className="w-full h-1.5 bg-black/10 rounded-lg appearance-none cursor-pointer accent-optiq-gold-dark"
                        />
                        <span className="text-[10px] text-slate-gray block mt-1">Average transaction size.</span>
                      </div>

                      <div className="text-[9px] text-slate-gray uppercase font-bold tracking-wider leading-relaxed border-t border-black/5 pt-3">
                        * Comparison uses typical conversion growth metrics (+35% improvement) post core-speed tuning.
                      </div>
                    </div>

                    {/* Revenue Outcome metrics */}
                    <div className="bg-ink-black text-white rounded-2xl p-4 sm:p-5 flex flex-col justify-between min-h-[260px]">
                      <div className="space-y-4">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-optiq-gold block">Estimated Outcomes</span>
                        
                        <div className="flex justify-between border-b border-white/5 pb-2.5 text-xs text-white/60">
                          <span>Baseline Revenue (1% CR)</span>
                          <span className="font-mono">₹{baseRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                        </div>

                        <div className="flex justify-between border-b border-white/5 pb-2.5 text-xs text-white/80">
                          <span>Optiq Optimized Revenue (1.35% CR)</span>
                          <span className="font-mono text-green-400">₹{optiqRevenue.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
                        </div>
                      </div>

                      <div className="py-4">
                        <span className="text-[10px] uppercase font-bold text-white/40 block mb-1">Monthly Conversion Increase Lift</span>
                        <div className="text-3xl font-mono font-bold text-optiq-gold tracking-tight">
                          + ₹{monthlyLift.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                        </div>
                        <span className="text-[10px] text-white/40 block mt-1">Extra revenue generated each month.</span>
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-green-400 font-bold bg-green-500/10 border border-green-500/20 px-3 py-2 rounded-xl">
                        <CheckCircle className="w-4 h-4 shrink-0" />
                        <span>Estimated positive ROI within 30 days.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
            </motion.div>
          </AnimatePresence>
          
        </div>
      </div>

      {/* Approach Block */}
      <div className="bg-white border border-black/5 rounded-[32px] p-8 sm:p-12 shadow-level-1 text-slate-gray max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2 space-y-6">
            <span className="text-xs font-semibold tracking-wider text-optiq-gold uppercase block">• Our Approach</span>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink-black uppercase leading-tight">
              Combining Design, Speed, and Technical Innovation
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-gray font-normal">
              At Optiq Solutions, we reject standard templates and generic layout lists. We focus on building functional digital engines 
              that load rapidly, secure credentials safely, synchronize data seamlessly, and maximize your business conversions.
            </p>
          </div>
          <div className="lg:w-1/2 w-full grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-center">
            <div className="p-6 bg-canvas-cream/35 border border-black/5 rounded-2xl">
              <span className="block text-2xl font-bold text-ink-black mb-1">99+</span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-gray block">PageSpeed Performance</span>
            </div>
            <div className="p-6 bg-canvas-cream/35 border border-black/5 rounded-2xl">
              <span className="block text-2xl font-bold text-ink-black mb-1">&lt; 8ms</span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-gray block">Indexed Latency</span>
            </div>
            <div className="p-6 bg-canvas-cream/35 border border-black/5 rounded-2xl">
              <span className="block text-2xl font-bold text-ink-black mb-1">35%+</span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-gray block">Conversion Growth</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
