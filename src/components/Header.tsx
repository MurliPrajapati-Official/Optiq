import { motion, AnimatePresence } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import { useCurrency, CurrencyCode } from '../context/CurrencyContext';

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/pricing", label: "Pricing" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { currency, setCurrency } = useCurrency();

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-black/10 transition-all duration-300 pointer-events-auto">
        <div className="px-6 py-3.5 flex flex-row justify-between items-center w-full max-w-7xl mx-auto">
          {/* Logo with Tanker font */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-lg md:text-xl font-display font-bold uppercase tracking-wider text-ink-black flex items-center select-none">
              {/* Gold 8-pointed geometric star logo */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-2.5 flex-shrink-0">
                <g fill="url(#logoGoldGradient)">
                  <rect x="5.5" y="5.5" width="13" height="13" transform="rotate(0 12 12)" />
                  <rect x="5.5" y="5.5" width="13" height="13" transform="rotate(45 12 12)" />
                </g>
                <defs>
                  <linearGradient id="logoGoldGradient" x1="5.5" y1="5.5" x2="18.5" y2="18.5" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#DFB269" />
                    <stop offset="100%" stopColor="#B0833E" />
                  </linearGradient>
                </defs>
              </svg>
              <span>OPTIQ</span>
            </NavLink>
          </div>

          {/* Desktop nav with Framer Motion sliding pill */}
          <nav className="hidden lg:flex flex-1 justify-center gap-x-1 text-xs tracking-wider relative">
            {navLinks.map((link) => (
              <NavLink 
                key={link.to} 
                to={link.to} 
                end={link.end}
                className="relative py-2 px-4 rounded-none transition-colors group select-none"
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavBackground"
                        className="absolute inset-0 bg-ink-black rounded-none"
                        transition={{ type: "spring", stiffness: 350, damping: 26 }}
                      />
                    )}
                    <span className={`relative z-10 font-display uppercase tracking-widest font-semibold text-[11px] transition-colors duration-200 ${isActive ? 'text-white' : 'text-ink-black/60 group-hover:text-ink-black'}`}>
                      {link.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Section: Currency & Actions */}
          <div className="flex items-center gap-3 md:gap-4">
            
            {/* Custom Currency Selector Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-1.5 px-3 py-2 border border-black/10 hover:border-black/30 rounded-none text-xs font-medium text-ink-black hover:bg-black/5 transition-colors cursor-pointer"
              >
                <span>{currency === 'INR' ? '₹ INR' : currency === 'USD' ? '$ USD' : '£ GBP'}</span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={`transform transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
              
              {showDropdown && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)}></div>
                  <div className="absolute right-0 mt-2 w-32 bg-white border border-black/10 rounded-none shadow-level-2 py-1.5 z-50">
                    {(['INR', 'USD', 'GBP'] as CurrencyCode[]).map((code) => (
                      <button
                        key={code}
                        onClick={() => {
                          setCurrency(code);
                          setShowDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm font-medium hover:bg-black/5 transition-colors flex items-center justify-between ${currency === code ? 'text-optiq-gold font-bold' : 'text-slate-gray'}`}
                      >
                        <span>{code === 'INR' ? '₹ INR' : code === 'USD' ? '$ USD' : '£ GBP'}</span>
                        {currency === code && <span className="w-1.5 h-1.5 rounded-full bg-optiq-gold"></span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button className="w-9 h-9 md:w-10 md:h-10 rounded-none border border-black/10 hover:border-black/30 flex items-center justify-center transition-colors text-ink-black">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <button 
              className="lg:hidden w-9 h-9 md:w-10 md:h-10 rounded-none border border-black/10 hover:border-black/30 flex items-center justify-center transition-colors text-ink-black"
              onClick={() => setMobileOpen(true)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-white flex flex-col pt-24 px-6 pb-6 overflow-y-auto"
          >
            <button 
              className="absolute top-8 right-6 w-12 h-12 rounded-none border border-black/10 hover:border-black/30 flex items-center justify-center transition-colors text-ink-black"
              onClick={() => setMobileOpen(false)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <nav className="flex flex-col gap-6 text-2xl font-medium text-ink-black mt-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    isActive 
                      ? "text-ink-black flex justify-between items-center font-display uppercase tracking-wider" 
                      : "text-slate-gray hover:text-ink-black flex justify-between items-center transition-colors font-display uppercase tracking-wider"
                  }
                  end={link.end}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-50">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </NavLink>
              ))}
              <div className="w-full h-[1px] bg-black/10 my-4"></div>
              
              {/* Mobile Currency Swapper */}
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-wider font-bold text-slate-gray">Select Currency</span>
                <div className="flex gap-2">
                  {(['INR', 'USD', 'GBP'] as CurrencyCode[]).map((code) => (
                    <button
                      key={code}
                      onClick={() => {
                        setCurrency(code);
                        setMobileOpen(false);
                      }}
                      className={`flex-1 py-3 text-sm font-medium rounded-xl border text-center transition-colors ${currency === code ? 'border-optiq-gold bg-optiq-gold-light/20 text-optiq-gold-dark' : 'border-black/10 text-slate-gray'}`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="w-full h-[1px] bg-black/10 my-4"></div>
              <NavLink 
                to="/contact" 
                className="text-xl text-ink-black hover:text-optiq-gold font-display uppercase tracking-wider" 
                onClick={() => setMobileOpen(false)}
              >
                Support & Contact
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
