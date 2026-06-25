import React from 'react';

const partners = [
  {
    name: 'Metro Grill Group',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 160 40" fill="currentColor">
        <path d="M20 10 L35 10 L30 30 L15 30 Z" />
        <text x="45" y="26" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="14" letterSpacing="2.5">METRO GRILL</text>
      </svg>
    )
  },
  {
    name: 'Lumina Academy',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 160 40" fill="currentColor">
        <circle cx="20" cy="20" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
        <polygon points="20,13 25,24 15,24" />
        <text x="38" y="25" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="13" letterSpacing="2">LUMINA ACADEMY</text>
      </svg>
    )
  },
  {
    name: 'Announce.io',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 140 40" fill="currentColor">
        <rect x="10" y="10" width="20" height="20" rx="4" />
        <circle cx="20" cy="20" r="4" fill="white" />
        <text x="38" y="25" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="14" letterSpacing="2.5">ANNOUNCE</text>
      </svg>
    )
  },
  {
    name: 'Apex Retail',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 130 40" fill="currentColor">
        <polygon points="20,10 32,30 8,30" />
        <text x="40" y="25" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="14" letterSpacing="2.5">APEX RETAIL</text>
      </svg>
    )
  },
  {
    name: 'Fintech Labs',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 140 40" fill="currentColor">
        <circle cx="15" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="27" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <text x="42" y="25" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="14" letterSpacing="2.5">FINTECH</text>
      </svg>
    )
  }
];

export default function TrustedBy() {
  return (
    <section className="w-screen relative left-1/2 -translate-x-1/2 py-12 border-y border-black/5 bg-white/40 backdrop-blur-sm my-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-slate-gray mb-8">
          Trusted By Digital-First Innovators & Organizations
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 lg:gap-24 text-ink-black">
          {partners.map((p, idx) => (
            <div key={idx} className="flex items-center justify-center">
              {p.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
