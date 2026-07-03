import React from 'react';

const partners = [
  {
    name: 'The BP Street',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 160 40" fill="currentColor">
        <rect x="10" y="10" width="20" height="20" rx="3" />
        <text x="38" y="25" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="13" letterSpacing="2">THE BP STREET</text>
      </svg>
    )
  },
  {
    name: 'Norwang Cafe & Restaurant',
    logo: (
      <svg className="h-6 w-auto opacity-55 hover:opacity-100 hover:text-optiq-gold transition-opacity duration-300" viewBox="0 0 170 40" fill="currentColor">
        <circle cx="20" cy="20" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="20,15 24,24 16,24" />
        <text x="38" y="25" fontFamily="'Plein', sans-serif" fontWeight="bold" fontSize="13" letterSpacing="2">NORWANG CAFE</text>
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
