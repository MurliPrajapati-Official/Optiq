const folders = [
  {
    category: "RESTAURANTS",
    title: "Restaurants & Dining",
    count: 12,
    scope: [
      "Online Menu Updates",
      "Order Form Uptime",
      "Google Business Hours Sync",
      "Reservation Link Verification"
    ],
    focus: "We keep your digital menu up to date with your in-house prices, make sure your online orders link correctly during dinner rushes, and verify your Google Business details are accurate daily."
  },
  {
    category: "SCHOOLS",
    title: "Schools & Academies",
    count: 8,
    scope: [
      "Admissions & Registration Pages",
      "Holiday & Event Calendar Sync",
      "Emergency Advisory Banners",
      "Document Download Links"
    ],
    focus: "We make sure parents can always find registration documents, admissions pages are simple to navigate, and school closures or calendar updates are posted instantly."
  },
  {
    category: "STARTUPS",
    title: "Startups & Services",
    count: 15,
    scope: [
      "Landing Page Text Updates",
      "Contact & Lead Form Audits",
      "Marketing Link Verification",
      "Analytics Tag Tracking"
    ],
    focus: "We publish promotional pages quickly, make sure your contact and lead forms route messages to your inbox without fail, and audit tracking tags so your analytics never break."
  }
];

export default function IndustryExplorer() {
  return (
    <section className="py-24 w-full relative">
      <div className="pl-6 mb-16 md:mb-20 max-w-7xl mx-auto">
        <div className="flex items-center eyebrow text-slate-gray mb-6">
          <span className="eyebrow-dot">•</span> TARGET INDUSTRIES
        </div>
        <h2 className="text-4xl sm:text-5xl font-medium tracking-tight text-ink-black leading-[1.1] max-w-2xl uppercase">
          Industries We Serve
        </h2>
      </div>

      {/* Wall of Project Cards Grid */}
      <div className="px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12 items-start max-w-7xl mx-auto text-slate-gray">
        {folders.map((folder, i) => {
          return (
            <div key={folder.category} className="flex flex-col w-full relative bg-white border border-black/5 rounded-3xl shadow-level-1 overflow-hidden transition-all duration-300 hover:shadow-level-2 hover:-translate-y-1">
              
              {/* Header block */}
              <div className="w-full bg-lifted-cream px-8 py-10 relative flex flex-col min-h-[160px] border-b border-black/5">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-2xl font-semibold tracking-tight text-ink-black uppercase">
                    {folder.title}
                  </h3>
                  <span className="text-xs font-semibold text-slate-gray bg-canvas-cream rounded-full px-4 py-1.5 shadow-sm whitespace-nowrap ml-4">
                    {folder.count} Active
                  </span>
                </div>
                <p className="text-sm text-slate-gray">
                  Digital Ecosystem Management
                </p>
                
                {/* Decorative Element */}
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-optiq-gold/5 rounded-full blur-2xl"></div>
              </div>

              {/* Body Content */}
              <div className="p-8 sm:p-10 flex flex-col space-y-8 relative z-10">
                {/* Oversight Scope Checklist */}
                <div>
                  <span className="text-xs text-ink-black block uppercase tracking-wider mb-4 font-bold">Scope of Support</span>
                  <ul className="space-y-3">
                    {folder.scope.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-gray">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-optiq-gold/10 flex items-center justify-center mt-0.5">
                           <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-optiq-gold)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Operational Focus Outcome */}
                <div className="pt-8 border-t border-black/5">
                  <span className="text-xs text-ink-black block uppercase tracking-wider mb-3 font-bold">Our Focus</span>
                  <p className="text-sm text-slate-gray leading-relaxed font-medium">
                    "{folder.focus}"
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
