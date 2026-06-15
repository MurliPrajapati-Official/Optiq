import { motion } from 'motion/react';

const logs = [
  { time: "09:42 AM", action: "Menu Updated for Client_04", success: false },
  { time: "11:16 AM", action: "Mobile CSS Patch Deployed", success: true },
  { time: "01:03 PM", action: "Backup Archive Completed", success: false },
  { time: "02:30 PM", action: "Contact Form API Verified", success: false },
  { time: "03:41 PM", action: "Monitoring Service Heartbeat...", fading: true },
];

export default function ActivityFeed() {
  return (
    <div className="bg-lifted-cream p-8 md:p-10 w-full mt-8 md:mt-10 flex-1 flex flex-col radius-stadium shadow-level-1 relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-canvas-cream radius-circle mix-blend-multiply opacity-50 blur-xl"></div>
      
      <div className="mb-8 flex justify-between items-center border-b border-black/10 pb-4 relative z-10">
        <div className="flex items-center eyebrow text-slate-gray">
          <span className="eyebrow-dot">•</span> LIVE ACTIVITY FEED
        </div>
        <span className="text-[12px] font-bold tracking-widest text-signal-orange bg-signal-orange/10 px-3 py-1 radius-pill">REC</span>
      </div>
      
      <div className="space-y-3 flex-1 relative z-10">
        {logs.map((log, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex gap-4 md:gap-6 group cursor-default items-center bg-white p-4 radius-pill border border-black/5 hover:border-black/10 hover:shadow-sm transition-all"
          >
            <span className="text-[12px] text-slate-gray w-20 shrink-0 font-mono">[{log.time}]</span>
            <div className="flex items-center gap-3 flex-1 min-w-0">
              {/* Status indicator circle */}
              {!log.fading ? (
                <span className={`w-2.5 h-2.5 shrink-0 radius-circle ${log.success ? 'bg-signal-orange' : 'bg-ink-black'}`}></span>
              ) : (
                <span className="w-2.5 h-2.5 shrink-0 radius-circle border-2 border-slate-gray/30 bg-transparent"></span>
              )}
              <span className={`text-[14px] md:text-[15px] font-[500] leading-none ${log.fading ? 'text-slate-gray opacity-70' : 'text-ink-black'}`}>
                {log.action}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
