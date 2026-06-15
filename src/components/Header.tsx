import { motion, AnimatePresence } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/management", label: "Management" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" }
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-ink-black font-medium px-2"
      : "text-ink-black font-medium hover:text-signal-orange transition-colors px-2";

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 flex justify-center w-full pointer-events-none mt-6">
        <div className="bg-white/95 backdrop-blur-sm radius-pill shadow-level-1 px-8 py-3 flex flex-row justify-between items-center w-full max-w-7xl pointer-events-auto border border-black/5">
          {/* Logo */}
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-xl md:text-2xl font-bold tracking-tight text-ink-black flex items-center">
              {/* Gold 8-pointed geometric star logo */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mr-2 flex-shrink-0">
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
              <span className="sr-only md:not-sr-only">OPTIQ SOLUTIONS</span>
            </NavLink>
          </div>

          {/* Desktop nav */}
          <nav className="hidden lg:flex flex-1 justify-center gap-x-12 text-[16px] tracking-tight">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} end={link.end}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Search/Menu Icons */}
          <div className="flex items-center gap-4">
            <button className="w-12 h-12 radius-circle hover:bg-black/5 flex items-center justify-center transition-colors text-ink-black">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <button 
              className="lg:hidden w-12 h-12 radius-circle hover:bg-black/5 flex items-center justify-center transition-colors text-ink-black"
              onClick={() => setMobileOpen(true)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
              className="absolute top-8 right-6 w-12 h-12 radius-circle hover:bg-black/5 flex items-center justify-center transition-colors text-ink-black"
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
                    isActive ? "text-ink-black flex justify-between items-center" : "text-slate-gray hover:text-ink-black flex justify-between items-center transition-colors"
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
              <NavLink to="/contact" className="text-xl text-ink-black hover:text-signal-orange" onClick={() => setMobileOpen(false)}>
                Support & Contact
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
