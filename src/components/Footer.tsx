import { NavLink } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { currency, setCurrency } = useCurrency();
  
  return (
    <footer className="w-full bg-ink-black text-white pt-24 pb-[148px] px-6 sm:px-8 md:px-[100px] mt-32 flex flex-col gap-16">
      
      {/* Large Conversational H2 */}
      <div className="space-y-4">
        <h2 className="text-3xl md:text-5xl lg:text-[64px] font-medium tracking-tight max-w-[800px] leading-[1.1] text-white">
          We're always here when you need us.
        </h2>
        <p className="text-lg md:text-xl text-optiq-gold font-medium tracking-wide">
          Let's turn your ideas into powerful digital solutions.
        </p>
      </div>

      {/* 4-Column Link Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-8">
        
        {/* Column 1 */}
        <div className="space-y-6">
          <h4 className="text-[14px] font-bold tracking-[0.04em] uppercase text-slate-gray">
            Services
          </h4>
          <ul className="space-y-4 text-[14px] font-[450]">
            <li><NavLink to="/management" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Digital Management<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
            <li><NavLink to="/services" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Security Solutions<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
            <li><NavLink to="/work" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Case Studies<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div className="space-y-6">
          <h4 className="text-[14px] font-bold tracking-[0.04em] uppercase text-slate-gray">
            Company
          </h4>
          <ul className="space-y-4 text-[14px] font-[450]">
            <li><NavLink to="/about" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">About Optiq<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
            <li><NavLink to="/about" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Careers<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
            <li><NavLink to="/contact" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Contact Us<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="space-y-6">
          <h4 className="text-[14px] font-bold tracking-[0.04em] uppercase text-slate-gray">
            Resources
          </h4>
          <ul className="space-y-4 text-[14px] font-[450]">
            <li><NavLink to="/blog" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Blog Insights<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
            <li><a href="/#section-faq" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">FAQ / Inquiries<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></a></li>
            <li><NavLink to="/process" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Standard Protocols<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
            <li><NavLink to="/about" className="group inline-flex items-center hover:text-optiq-gold transition-colors duration-300">Partner Network<span className="text-xs ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span></NavLink></li>
          </ul>
        </div>

        {/* Column 4 - Connect */}
        <div className="space-y-6">
          <h4 className="text-[14px] font-bold tracking-[0.04em] uppercase text-slate-gray">
            Connect
          </h4>
          <ul className="space-y-4 text-[14px] font-[450] text-slate-gray">
            <li>
              <a href="mailto:hello.optiq@gmail.com" className="group hover:text-optiq-gold transition-colors duration-300 flex items-center gap-2 text-white">
                <svg className="transition-transform duration-300 group-hover:scale-110" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                hello.optiq@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+919084075XXX" className="group hover:text-optiq-gold transition-colors duration-300 flex items-center gap-2 text-white">
                <svg className="transition-transform duration-300 group-hover:scale-110" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                +91 9084075XXX
              </a>
            </li>
            <li className="text-white text-xs tracking-wider">
              @optiqsolutions
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/30 pt-8 mt-12 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
        
        {/* Copyright & Legal Links */}
        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-6 text-[14px] font-[450] text-white">
          <div className="text-white font-medium mr-4">
            © {currentYear} Optiq Solutions
          </div>
          <NavLink to="/" className="hover:text-optiq-gold transition-colors duration-300">Global Privacy Policy</NavLink>
          <NavLink to="/" className="hover:text-optiq-gold transition-colors duration-300">Terms of Use</NavLink>
          <NavLink to="/" className="hover:text-optiq-gold transition-colors duration-300">Privacy Choices</NavLink>
        </div>

        {/* Locale & Social & Currency */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 w-full lg:w-auto">
          
          {/* Currency Toggle Pill */}
          <div className="flex items-center gap-1 border border-white/20 rounded-full p-1 bg-white/5 shrink-0">
            {(['INR', 'USD', 'GBP'] as const).map((code) => (
              <button
                key={code}
                onClick={() => setCurrency(code)}
                className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer hover:scale-105 ${
                  currency === code
                    ? 'bg-optiq-gold text-ink-black shadow-sm'
                    : 'text-white/60 hover:text-optiq-gold hover:bg-optiq-gold/10'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Country/Language Selector Pill */}
          <button className="flex items-center justify-between gap-4 border border-white/40 radius-pill px-6 py-2 text-[14px] text-white hover:bg-optiq-gold/10 hover:border-optiq-gold hover:text-optiq-gold transition-all duration-300 w-full sm:w-auto">
            <span>India - English</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="group w-10 h-10 radius-circle border border-white/40 flex items-center justify-center hover:bg-optiq-gold/10 hover:border-optiq-gold hover:text-optiq-gold transition-all duration-300">
              <span className="sr-only">LinkedIn</span>
              <svg className="transition-transform duration-300 group-hover:scale-110" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#" className="group w-10 h-10 radius-circle border border-white/40 flex items-center justify-center hover:bg-optiq-gold/10 hover:border-optiq-gold hover:text-optiq-gold transition-all duration-300">
              <span className="sr-only">Facebook</span>
              <svg className="transition-transform duration-300 group-hover:scale-110" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="group w-10 h-10 radius-circle border border-white/40 flex items-center justify-center hover:bg-optiq-gold/10 hover:border-optiq-gold hover:text-optiq-gold transition-all duration-300">
              <span className="sr-only">X</span>
              <svg className="transition-transform duration-300 group-hover:scale-110" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
            </a>
            <a href="#" className="group w-10 h-10 radius-circle border border-white/40 flex items-center justify-center hover:bg-optiq-gold/10 hover:border-optiq-gold hover:text-optiq-gold transition-all duration-300">
              <span className="sr-only">YouTube</span>
              <svg className="transition-transform duration-300 group-hover:scale-110" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
