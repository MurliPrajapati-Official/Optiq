import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Store, GraduationCap, Laptop, ChevronRight, 
  RefreshCw, CheckCircle, FileText, Send, 
  CloudLightning, ShieldCheck 
} from 'lucide-react';

const folders = [
  {
    category: "RESTAURANTS",
    title: "Restaurants & Hospitality",
    count: 12,
    focus: "We synchronize your digital menus with in-house registers dynamically, preventing billing disputes and maintaining absolute price parity during dining rushes.",
    metrics: "100% Price Parity • Zero Order Failures"
  },
  {
    category: "SCHOOLS",
    title: "Schools & Academies",
    count: 8,
    focus: "We stabilize admissions portals and registrar forms on serverless hosting, caching document downloads globally to ensure zero crash risk during enrollment cycles.",
    metrics: "Sub-Second Load Times • 0% Form Errors"
  },
  {
    category: "STARTUPS",
    title: "Startups & Services",
    count: 15,
    focus: "We decouple marketing banners and landing pages from codebases using custom headless configurations, allowing fast announcement updates without developers.",
    metrics: "Self-Managed Control • Instant Campaigns"
  }
];

export default function IndustryExplorer() {
  const [activeTab, setActiveTab] = useState(0);

  // Restaurants Simulator State
  const [posPrice, setPosPrice] = useState(1200);
  const [webPrice, setWebPrice] = useState(1200);
  const [syncingMenu, setSyncingMenu] = useState(false);
  const [syncStatus, setSyncStatus] = useState("Synced");

  // Schools Simulator State
  const [formName, setFormName] = useState("John Doe");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formStep, setFormStep] = useState("Ready");
  const [dbRecords, setDbRecords] = useState<string[]>([]);

  // Startups Simulator State
  const [cmsInput, setCmsInput] = useState("Announcing Version 2.0 Setup!");
  const [publishedHeader, setPublishedHeader] = useState("Building Digital Experiences");
  const [publishing, setPublishing] = useState(false);

  // POS Menu Sync trigger
  const triggerMenuSync = () => {
    if (syncingMenu) return;
    setSyncingMenu(true);
    setSyncStatus("Price changed in POS. Syncing...");
    
    setTimeout(() => {
      setWebPrice(posPrice);
      setSyncingMenu(false);
      setSyncStatus("✓ Price Synced (12ms latency)");
    }, 800);
  };

  // Admissions Form Dispatch trigger
  const triggerFormSubmit = () => {
    if (formSubmitted) return;
    setFormSubmitted(true);
    setFormStep("Encrypting payload...");
    
    setTimeout(() => {
      setFormStep("Routing through Edge CDN CDN...");
    }, 400);

    setTimeout(() => {
      setFormStep("Logging transaction in database...");
    }, 800);

    setTimeout(() => {
      setFormStep("Verified: Secure Dispatch Complete.");
      setDbRecords(prev => [...prev, `${formName} (Admissions: Form Submitted)`]);
    }, 1200);
  };

  const resetFormSubmit = () => {
    setFormSubmitted(false);
    setFormStep("Ready");
  };

  // CMS Publish trigger
  const triggerCmsPublish = () => {
    setPublishing(true);
    
    setTimeout(() => {
      setPublishedHeader(cmsInput);
      setPublishing(false);
    }, 600);
  };

  return (
    <section className="py-24 w-full relative">
      <div className="pl-6 mb-16 md:mb-20 max-w-7xl mx-auto">
        <div className="flex items-center eyebrow text-slate-gray mb-6">
          <span className="eyebrow-dot">•</span> TARGET SECTORS
        </div>
        <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink-black leading-[1.1] max-w-2xl uppercase">
          Industries We Serve
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch text-slate-gray">
        
        {/* Navigation Sidebar Drawer - Desktop */}
        <div className="hidden lg:flex lg:col-span-4 flex-col gap-4">
          {folders.map((folder, idx) => {
            const active = idx === activeTab;
            return (
              <button
                key={folder.category}
                onClick={() => setActiveTab(idx)}
                className={`text-left p-6 rounded-3xl border transition-all duration-300 cursor-pointer ${
                  active 
                    ? 'bg-white border-black/10 shadow-level-2 scale-[1.01]' 
                    : 'bg-white/40 hover:bg-white border-black/5 hover:border-black/10 shadow-level-1'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    {idx === 0 && <Store className={`w-5 h-5 ${active ? 'text-optiq-gold-dark' : 'text-slate-gray/60'}`} />}
                    {idx === 1 && <GraduationCap className={`w-5 h-5 ${active ? 'text-optiq-gold-dark' : 'text-slate-gray/60'}`} />}
                    {idx === 2 && <Laptop className={`w-5 h-5 ${active ? 'text-optiq-gold-dark' : 'text-slate-gray/60'}`} />}
                    <h3 className={`text-md font-bold uppercase tracking-tight ${active ? 'text-ink-black' : 'text-slate-gray'}`}>
                      {folder.title}
                    </h3>
                  </div>
                  <span className="text-[9px] font-mono bg-canvas-cream font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                    {folder.count} Active
                  </span>
                </div>
                
                <p className="text-xs sm:text-sm leading-relaxed mb-4">
                  {folder.focus}
                </p>

                <div className="border-t border-black/5 pt-3.5 flex justify-between items-center text-[10px] uppercase tracking-wider font-bold">
                  <span className="text-optiq-gold-dark">{folder.metrics}</span>
                  <ChevronRight className={`w-4 h-4 transition-transform ${active ? 'translate-x-1' : 'opacity-40'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation & Info - Mobile */}
        <div className="lg:hidden col-span-1 flex flex-col gap-4">
          {/* Grid Tabs */}
          <div className="grid grid-cols-3 gap-1.5">
            {folders.map((folder, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={folder.category}
                  onClick={() => setActiveTab(idx)}
                  className={`px-1 py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-center transition-all duration-300 border ${
                    active 
                      ? 'bg-ink-black border-ink-black text-white shadow-sm' 
                      : 'bg-white border-black/5 text-slate-gray'
                  }`}
                >
                  {folder.title.split(' & ')[0]}
                </button>
              );
            })}
          </div>
          {/* Active Folder Info Box */}
          <div className="bg-white border border-black/5 p-5 shadow-level-1">
            <p className="text-xs sm:text-sm leading-relaxed text-slate-gray mb-3">
              {folders[activeTab].focus}
            </p>
            <div className="text-[10px] uppercase tracking-wider font-bold text-optiq-gold-dark">
              {folders[activeTab].metrics}
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Simulator Console */}
        <div className="lg:col-span-8 bg-white border border-black/5 rounded-[32px] p-6 lg:p-10 shadow-level-2 min-h-[480px] flex flex-col justify-between overflow-hidden relative">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col justify-between"
            >
              
              {/* ----------------- DESKTOP VERSION ----------------- */}
              <div className="hidden lg:flex flex-col justify-between flex-1">
                {/* Simulator 0: Restaurants Price Match */}
                {activeTab === 0 && (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase text-ink-black mb-1 flex items-center gap-2">
                        <RefreshCw className="w-5 h-5 text-optiq-gold-dark" /> Real-time Register Menu Sync
                      </h3>
                      <p className="text-xs text-slate-gray">Simulate menu editing on local register database. See live menu update instantly.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch my-auto">
                      {/* Left: POS Register terminal */}
                      <div className="bg-canvas-cream/50 border border-black/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-gray pb-2 border-b border-black/5 mb-4">
                            <span>POS register db</span>
                            <span className="text-green-600 font-mono">Connected</span>
                          </div>
                          
                          <div className="bg-white border border-black/5 rounded-xl p-4 shadow-sm text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-gray block mb-1">Item: Truffle Steak</span>
                            <div className="text-2xl font-mono font-bold text-ink-black">₹{posPrice.toLocaleString()}</div>
                          </div>

                          <div className="mt-5 space-y-2">
                            <span className="text-[9px] uppercase font-bold text-slate-gray block">Adjust Register Price:</span>
                            <div className="flex items-center gap-3">
                              <button 
                                onClick={() => setPosPrice(p => Math.max(900, p - 50))}
                                className="w-10 h-10 bg-white border border-black/10 hover:border-black/30 rounded-xl font-bold font-mono text-lg flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                              >
                                -
                              </button>
                              <div className="flex-1 text-center font-mono font-semibold text-sm">₹{posPrice}</div>
                              <button 
                                onClick={() => setPosPrice(p => Math.min(2200, p + 50))}
                                className="w-10 h-10 bg-white border border-black/10 hover:border-black/30 rounded-xl font-bold font-mono text-lg flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={triggerMenuSync}
                          disabled={syncingMenu || posPrice === webPrice}
                          className="mt-6 w-full bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-3 rounded-xl transition-all uppercase tracking-wider cursor-pointer disabled:opacity-40"
                        >
                          {syncingMenu ? 'Broadcasting Sync...' : 'Sync POS to Live Web'}
                        </button>
                      </div>

                      {/* Right: Live Customer Website Menu */}
                      <div className="bg-ink-black text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                        <div>
                          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-white/40 pb-2 border-b border-white/5 mb-4">
                            <span>Live Customer Web Menu</span>
                            <span className="text-optiq-gold flex items-center gap-1">🔒 SSL Secure</span>
                          </div>

                          <div className="space-y-4">
                            <div className="flex justify-between items-center py-2.5 border-b border-white/5">
                              <div>
                                <span className="text-xs font-semibold block text-white/90">Signature Garlic Ribeye</span>
                                <span className="text-[9px] text-white/40">Includes local truffle butter</span>
                              </div>
                              <span className="text-xs font-mono font-bold text-optiq-gold">₹{webPrice.toLocaleString()}</span>
                            </div>

                            <div className="flex justify-between items-center py-2.5 border-b border-white/5 text-white/40 text-[10px]">
                              <span>Local Draft Beer (Pint)</span>
                              <span className="font-mono">₹280</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 p-2.5 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 text-[10px] font-mono text-white/60">
                          <span className={`w-2 h-2 rounded-full ${syncingMenu ? 'bg-yellow-400 animate-ping' : 'bg-green-400'}`}></span>
                          <span>Status: {syncStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator 1: Schools Admissions Form Dispatch */}
                {activeTab === 1 && (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase text-ink-black mb-1 flex items-center gap-2">
                        <CloudLightning className="w-5 h-5 text-optiq-gold-dark" /> Serverless CDN Form Dispatch
                      </h3>
                      <p className="text-xs text-slate-gray">Submit student data on high-traffic serverless networks to verify database logs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch my-auto">
                      {/* Left: Admissions form interface */}
                      <div className="bg-canvas-cream/50 border border-black/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="space-y-3.5">
                          <span className="text-[10px] uppercase font-bold text-slate-gray block pb-1 border-b border-black/5">Admissions Portal Form</span>
                          
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-slate-gray block">Applicant Full Name</label>
                            <input 
                              type="text" 
                              value={formName} 
                              onChange={(e) => setFormName(e.target.value)}
                              disabled={formSubmitted}
                              className="w-full bg-white border border-black/10 rounded-lg px-3 py-2 text-xs text-ink-black focus:outline-none focus:border-optiq-gold disabled:opacity-50"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-slate-gray block">Registrar Intake Level</label>
                            <select disabled className="w-full bg-white border border-black/10 rounded-lg px-3 py-2 text-xs text-slate-gray/70 disabled:opacity-50">
                              <option>Grade 9 Admissions (Fall)</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-5">
                          <button
                            onClick={triggerFormSubmit}
                            disabled={formSubmitted || !formName}
                            className="flex-1 bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-3 rounded-xl transition-all uppercase tracking-wider cursor-pointer disabled:opacity-40"
                          >
                            Submit Form
                          </button>
                          {formSubmitted && (
                            <button
                              onClick={resetFormSubmit}
                              className="bg-white hover:bg-slate-50 border border-black/10 text-ink-black text-xs font-semibold px-4 rounded-xl cursor-pointer"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Right: Edge database registry logs */}
                      <div className="bg-ink-black text-[#D1CDC7] font-mono text-[10px] rounded-2xl p-5 border border-white/5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center text-[9px] text-white/40 pb-2 border-b border-white/5 mb-3">
                            <span>Secure Serverless Vault Logs</span>
                            <span className="text-green-400">● SECURE SSL</span>
                          </div>

                          <div className="space-y-1 text-slate-gray">
                            <div className="text-[9px] text-white/40">// Submission workflow state:</div>
                            <div className="text-white/80">{formStep}</div>
                          </div>

                          {dbRecords.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/5">
                              <span className="text-[9px] text-white/40 block mb-2">// Saved Registrar Records:</span>
                              <div className="space-y-1 max-h-[80px] overflow-y-auto">
                                {dbRecords.map((rec, i) => (
                                  <div key={i} className="text-green-400 text-[9px] flex items-center gap-1.5">
                                    <CheckCircle className="w-3 h-3 text-green-400" /> {rec}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="text-[9px] text-white/40 border-t border-white/5 pt-3.5 mt-2 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-optiq-gold" /> Data fully compiled and encrypted.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator 2: Startups CMS Banner Deploy */}
                {activeTab === 2 && (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase text-ink-black mb-1 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-optiq-gold-dark" /> Headless CMS Post Simulator
                      </h3>
                      <p className="text-xs text-slate-gray">Test how marketing teams publish news alerts bypasses the dev queue instantly.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch my-auto">
                      {/* Left: CMS Editor mockup */}
                      <div className="bg-canvas-cream/50 border border-black/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="space-y-3.5">
                          <span className="text-[10px] uppercase font-bold text-slate-gray block pb-1 border-b border-black/5">Headless Admin Panel</span>
                          
                          <div className="space-y-1.5">
                            <span className="text-[9px] uppercase font-bold text-slate-gray block">Select Preset Campaign Badge:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {["Version 2.0 Launched!", "$2M Seed Round Secured", "Holiday Promo Active!"].map(preset => (
                                <button
                                  key={preset}
                                  onClick={() => setCmsInput(preset)}
                                  className={`text-[9px] px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${cmsInput === preset ? 'bg-ink-black border-ink-black text-white' : 'bg-white border-black/10 text-slate-gray hover:text-ink-black'}`}
                                >
                                  {preset.split(' ')[0] + ' ' + (preset.split(' ')[1] || '')}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1 mt-3">
                            <label className="text-[10px] font-semibold text-slate-gray block">Custom Headline Input</label>
                            <input 
                              type="text" 
                              value={cmsInput} 
                              onChange={(e) => setCmsInput(e.target.value)}
                              className="w-full bg-white border border-black/10 rounded-lg px-3 py-2 text-xs text-ink-black focus:outline-none focus:border-optiq-gold"
                              placeholder="Type homepage headline..."
                            />
                          </div>
                        </div>

                        <button
                          onClick={triggerCmsPublish}
                          disabled={publishing || !cmsInput}
                          className="mt-6 w-full bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-3 rounded-xl transition-all uppercase tracking-wider cursor-pointer"
                        >
                          {publishing ? 'Saving & Rebuilding Static CDN...' : 'Deploy to Production'}
                        </button>
                      </div>

                      {/* Right: Startup Landing Page mockup */}
                      <div className="bg-[#1A1A18] text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden text-center justify-center min-h-[220px]">
                        
                        {/* Browser header layout mockup */}
                        <div className="absolute top-0 inset-x-0 bg-white/5 px-4 py-2 border-b border-white/5 text-[9px] flex items-center justify-between text-white/40">
                          <span>https://announce.io</span>
                          <span>🔒 STATIC EDGE</span>
                        </div>

                        <div className="my-auto space-y-3 py-6 px-2">
                          <div className="inline-block bg-optiq-gold/10 border border-optiq-gold/30 rounded-full px-3 py-1 text-[8px] font-bold text-optiq-gold uppercase tracking-wider animate-pulse">
                            ✓ Published via CMS
                          </div>
                          <h4 className="text-md sm:text-lg font-bold uppercase tracking-tight text-white transition-all duration-300">
                            {publishing ? 'Updating Live Site...' : publishedHeader}
                          </h4>
                          <p className="text-[10px] text-white/50 max-w-[200px] mx-auto leading-relaxed">
                            Optiq's Headless stack updates CDN routes automatically without compiling site code.
                          </p>
                        </div>

                        <div className="text-[8px] text-white/20 font-mono">
                          Server Status: HTTP 200 Cached • Rebuilt in 542ms
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* ----------------- MOBILE VERSION ----------------- */}
              <div className="lg:hidden flex flex-col justify-between flex-1">
                {/* Simulator 0: Restaurants Price Match */}
                {activeTab === 0 && (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase text-ink-black mb-1 flex items-center gap-2">
                        <RefreshCw className="w-5 h-5 text-optiq-gold-dark" /> Real-time Register Menu Sync
                      </h3>
                      <p className="text-xs text-slate-gray">Simulate menu editing on local register database. See live menu update instantly.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 items-stretch my-auto">
                      {/* Left: POS Register terminal */}
                      <div className="bg-canvas-cream/50 border border-black/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center text-xs uppercase font-bold text-slate-gray pb-2 border-b border-black/5 mb-4">
                            <span>POS register db</span>
                            <span className="text-green-600 font-mono">Connected</span>
                          </div>
                          
                          <div className="bg-white border border-black/5 rounded-xl p-4 shadow-sm text-center">
                            <span className="text-[10px] uppercase font-bold text-slate-gray block mb-1">Item: Truffle Steak</span>
                            <div className="text-2xl font-mono font-bold text-ink-black">₹{posPrice.toLocaleString()}</div>
                          </div>

                          {/* Adjust price interface */}
                          <div className="mt-5 space-y-2">
                            <span className="text-[10px] uppercase font-bold text-slate-gray block">Adjust Register Price:</span>
                            <div className="flex items-center gap-3">
                              <button 
                                onClick={() => setPosPrice(p => Math.max(900, p - 50))}
                                className="w-10 h-10 bg-white border border-black/10 hover:border-black/30 rounded-xl font-bold font-mono text-lg flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                              >
                                -
                              </button>
                              <div className="flex-1 text-center font-mono font-semibold text-sm">₹{posPrice}</div>
                              <button 
                                onClick={() => setPosPrice(p => Math.min(2200, p + 50))}
                                className="w-10 h-10 bg-white border border-black/10 hover:border-black/30 rounded-xl font-bold font-mono text-lg flex items-center justify-center cursor-pointer transition-colors shadow-sm"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={triggerMenuSync}
                          disabled={syncingMenu || posPrice === webPrice}
                          className="mt-5 w-full bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-3 rounded-xl transition-all uppercase tracking-wider cursor-pointer disabled:opacity-40"
                        >
                          {syncingMenu ? 'Syncing...' : 'Sync POS to Live Web'}
                        </button>
                      </div>

                      {/* Right: Live Customer Website Menu */}
                      <div className="bg-ink-black text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden">
                        <div>
                          <div className="flex justify-between items-center text-[10px] uppercase font-bold text-white/40 pb-2 border-b border-white/5 mb-4">
                            <span>Live Customer Web Menu</span>
                            <span className="text-optiq-gold flex items-center gap-1 text-[10px]">🔒 SSL Secure</span>
                          </div>

                          <div className="space-y-3">
                            <div className="flex justify-between items-center py-2 border-b border-white/5">
                              <div>
                                <span className="text-xs font-semibold block text-white/90">Signature Garlic Ribeye</span>
                                <span className="text-[10px] text-white/40">Includes local truffle butter</span>
                              </div>
                              <span className="text-xs font-mono font-bold text-optiq-gold">₹{webPrice.toLocaleString()}</span>
                            </div>

                            <div className="flex justify-between items-center py-2 border-b border-white/5 text-white/40 text-[10px]">
                              <span>Local Draft Beer (Pint)</span>
                              <span className="font-mono">₹280</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 p-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2 text-[10px] font-mono text-white/60">
                          <span className={`w-1.5 h-1.5 rounded-full ${syncingMenu ? 'bg-yellow-400 animate-ping' : 'bg-green-400'}`}></span>
                          <span className="truncate">Status: {syncStatus}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator 1: Schools Admissions Form Dispatch */}
                {activeTab === 1 && (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase text-ink-black mb-1 flex items-center gap-2">
                        <CloudLightning className="w-5 h-5 text-optiq-gold-dark" /> Serverless CDN Form Dispatch
                      </h3>
                      <p className="text-xs text-slate-gray">Submit student data on high-traffic serverless networks to verify database logs.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 items-stretch my-auto">
                      {/* Left: Admissions form interface */}
                      <div className="bg-canvas-cream/50 border border-black/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="space-y-3">
                          <span className="text-[10px] uppercase font-bold text-slate-gray block pb-1 border-b border-black/5">Admissions Portal Form</span>
                          
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-slate-gray block">Applicant Full Name</label>
                            <input 
                              type="text" 
                              value={formName} 
                              onChange={(e) => setFormName(e.target.value)}
                              disabled={formSubmitted}
                              className="w-full bg-white border border-black/10 rounded-lg px-3 py-2 text-xs text-ink-black focus:outline-none focus:border-optiq-gold disabled:opacity-50"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-slate-gray block">Registrar Intake Level</label>
                            <select disabled className="w-full bg-white border border-black/10 rounded-lg px-3 py-2 text-xs text-slate-gray/70 disabled:opacity-50">
                              <option>Grade 9 Admissions (Fall)</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex gap-2 mt-5">
                          <button
                            onClick={triggerFormSubmit}
                            disabled={formSubmitted || !formName}
                            className="flex-1 bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-3 rounded-xl transition-all uppercase tracking-wider cursor-pointer disabled:opacity-40"
                          >
                            Submit Form
                          </button>
                          {formSubmitted && (
                            <button
                              onClick={resetFormSubmit}
                              className="bg-white hover:bg-slate-50 border border-black/10 text-ink-black text-xs font-semibold px-4 rounded-xl cursor-pointer"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Right: Edge database registry logs */}
                      <div className="bg-ink-black text-[#D1CDC7] font-mono text-[10px] rounded-2xl p-5 border border-white/5 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center text-[9px] text-white/40 pb-2 border-b border-white/5 mb-3">
                            <span>Secure Serverless Vault Logs</span>
                            <span className="text-green-400">● SECURE SSL</span>
                          </div>

                          <div className="space-y-1 text-slate-gray">
                            <div className="text-[9px] text-white/40">// Submission workflow state:</div>
                            <div className="text-white/80">{formStep}</div>
                          </div>

                          {dbRecords.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-white/5">
                              <span className="text-[9px] text-white/40 block mb-2">// Saved Registrar Records:</span>
                              <div className="space-y-1 max-h-[80px] overflow-y-auto">
                                {dbRecords.map((rec, i) => (
                                  <div key={i} className="text-green-400 text-[9px] flex items-center gap-1.5">
                                    <CheckCircle className="w-3 h-3 text-green-400 shrink-0" /> {rec}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="text-[9px] text-white/40 border-t border-white/5 pt-3.5 mt-2 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-optiq-gold shrink-0" /> Data fully compiled and encrypted.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulator 2: Startups CMS Banner Deploy */}
                {activeTab === 2 && (
                  <div className="space-y-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold uppercase text-ink-black mb-1 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-optiq-gold-dark" /> Headless CMS Post Simulator
                      </h3>
                      <p className="text-xs text-slate-gray">Test how marketing teams publish news alerts bypasses the dev queue instantly.</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 items-stretch my-auto">
                      {/* Left: CMS Editor mockup */}
                      <div className="bg-canvas-cream/50 border border-black/5 rounded-2xl p-5 flex flex-col justify-between">
                        <div className="space-y-3">
                          <span className="text-[10px] uppercase font-bold text-slate-gray block pb-1 border-b border-black/5">Headless Admin Panel</span>
                          
                          <div className="space-y-1.5">
                            <span className="text-[9px] uppercase font-bold text-slate-gray block">Select Preset Campaign Badge:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {["Version 2.0 Launched!", "$2M Seed Round Secured", "Holiday Promo Active!"].map(preset => (
                                <button
                                  key={preset}
                                  onClick={() => setCmsInput(preset)}
                                  className={`text-[9px] px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${cmsInput === preset ? 'bg-ink-black border-ink-black text-white' : 'bg-white border-black/10 text-slate-gray hover:text-ink-black'}`}
                                >
                                  {preset.split(' ')[0] + ' ' + (preset.split(' ')[1] || '')}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-1 mt-3">
                            <label className="text-[10px] font-semibold text-slate-gray block">Custom Headline Input</label>
                            <input 
                              type="text" 
                              value={cmsInput} 
                              onChange={(e) => setCmsInput(e.target.value)}
                              className="w-full bg-white border border-black/10 rounded-lg px-3 py-2 text-xs text-ink-black focus:outline-none focus:border-optiq-gold"
                              placeholder="Type homepage headline..."
                            />
                          </div>
                        </div>

                        <button
                          onClick={triggerCmsPublish}
                          disabled={publishing || !cmsInput}
                          className="mt-6 w-full bg-ink-black hover:bg-optiq-gold hover:text-ink-black text-white text-xs font-semibold py-3 rounded-xl transition-all uppercase tracking-wider cursor-pointer"
                        >
                          {publishing ? 'Saving & Rebuilding Static CDN...' : 'Deploy to Production'}
                        </button>
                      </div>

                      {/* Right: Startup Landing Page mockup */}
                      <div className="bg-[#1A1A18] text-white rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden text-center justify-center min-h-[220px]">
                        
                        {/* Browser header layout mockup */}
                        <div className="absolute top-0 inset-x-0 bg-white/5 px-4 py-2 border-b border-white/5 text-[9px] flex items-center justify-between text-white/40">
                          <span>https://announce.io</span>
                          <span>🔒 STATIC EDGE</span>
                        </div>

                        <div className="my-auto space-y-3 py-6 px-2">
                          <div className="inline-block bg-optiq-gold/10 border border-optiq-gold/30 rounded-full px-3 py-1 text-[8px] font-bold text-optiq-gold uppercase tracking-wider animate-pulse">
                            ✓ Published via CMS
                          </div>
                          <h4 className="text-md sm:text-lg font-bold uppercase tracking-tight text-white transition-all duration-300">
                            {publishing ? 'Updating Live Site...' : publishedHeader}
                          </h4>
                          <p className="text-[10px] text-white/50 max-w-[200px] mx-auto leading-relaxed">
                            Optiq's Headless stack updates CDN routes automatically without compiling site code.
                          </p>
                        </div>

                        <div className="text-[8px] text-white/20 font-mono">
                          Server Status: HTTP 200 Cached • Rebuilt in 542ms
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </motion.div>
          </AnimatePresence>

        </div>
      </div>
    </section>
  );
}
