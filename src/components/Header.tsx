import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';

export default function Header() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "text-optiq-ink border-b border-optiq-ink pb-1"
      : "hover:text-optiq-ink transition-colors pb-1";

  return (
    <header className="w-full max-w-[1200px] mx-auto py-8 px-8 md:px-24 flex flex-col md:flex-row justify-between items-baseline border-b border-optiq-border mb-10">
      <div className="text-xs md:text-sm tracking-[0.2em] font-bold uppercase text-optiq-ink mb-6 md:mb-0">
        <NavLink to="/">OPTIQ / 2024</NavLink>
      </div>
      <nav className="hidden md:flex flex-wrap gap-x-8 gap-y-4 text-xs md:text-sm tracking-widest uppercase font-medium text-optiq-muted">
        <NavLink to="/" className={linkClass} end>Home</NavLink>
        <NavLink to="/management" className={linkClass}>Management</NavLink>
        <NavLink to="/services" className={linkClass}>Services</NavLink>
        <NavLink to="/work" className={linkClass}>Work</NavLink>
        <NavLink to="/process" className={linkClass}>Process</NavLink>
        <NavLink to="/about" className={linkClass}>About</NavLink>
        <NavLink to="/contact" className={linkClass}>Contact</NavLink>
      </nav>
      <div className="flex items-center gap-2 mt-6 md:mt-0">
        <div className="w-1.5 h-1.5 rounded-full bg-optiq-success"></div>
        <span className="text-xs tracking-widest font-mono text-optiq-ink uppercase">SYS_ACTIVE: 99.98% UPTIME</span>
      </div>
    </header>
  );
}
