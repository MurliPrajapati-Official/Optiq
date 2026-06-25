const outcomes = [
  { label: "Response & Execution SLA", value: "Under 2 Hours" },
  { label: "Active Managed Accounts", value: "45 Clients" },
  { label: "System Status", value: "100% Uptime This Month" },
];

export default function TrustLedger() {
  return (
    <section className="flex flex-col w-full mt-6 md:mt-24 h-fit">
      {/* Stewardship Overview Board */}
      <div className="bg-white border border-black/5 rounded-3xl p-5 sm:p-8 md:p-10 shadow-level-1 flex flex-col gap-8 text-slate-gray">
        <div>
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-black/10">
            <span className="text-[14px] uppercase tracking-wider font-semibold text-slate-gray">Performance Metrics</span>
          </div>

          <div className="space-y-8 mb-12">
            {outcomes.map((item, idx) => (
              <div key={idx} className="pb-4 border-b border-black/5">
                <div className="text-[13px] uppercase tracking-wider font-semibold text-slate-gray mb-2">{item.label}</div>
                <div className="text-xl sm:text-2xl font-semibold text-ink-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-[14px] text-slate-gray bg-canvas-cream inline-block px-4 py-2 rounded-full font-semibold">
            All updates are managed by senior directors.
          </div>
        </div>
      </div>
    </section>
  );
}
