export default function Footer() {
  return (
    <footer className="w-full max-w-[1200px] mx-auto py-12 px-8 md:px-24 mt-20 border-t border-optiq-border flex flex-col md:flex-row justify-between items-end gap-8">
      <div className="text-xs md:text-sm text-optiq-muted flex flex-wrap gap-x-12 gap-y-8">
        <div>
          <span className="block font-bold mb-1 tracking-widest uppercase">STATION</span>
          <span className="block font-mono tracking-wider">San Francisco, CA</span>
        </div>
        <div>
          <span className="block font-bold mb-1 tracking-widest uppercase">LATENCY</span>
          <span className="block font-mono tracking-wider">14ms @ Local Node</span>
        </div>
        <div>
          <span className="block font-bold mb-1 tracking-widest uppercase">LAST DEPLOY</span>
          <span className="block font-mono tracking-wider">Oct 24, 11:12 PM</span>
        </div>
      </div>
      <div className="text-left md:text-right">
        <div className="text-lg md:text-2xl font-display italic font-light text-optiq-ink mb-2 md:mb-4">Reliability is a product of attention.</div>
        <div className="text-[10px] md:text-xs uppercase tracking-widest font-mono text-optiq-muted opacity-60">No. 00-142B / Operations Manual</div>
      </div>
    </footer>
  );
}
