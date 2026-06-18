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
    <div className="bg-[#1F1F1F] p-6 text-[#f0f0f0] font-mono rounded-sm w-full mt-8 md:mt-10 flex-1 flex flex-col shadow-sm">
      <div className="text-xs md:text-sm opacity-60 mb-8 flex justify-between uppercase tracking-widest font-bold">
        <span>LIVE_ACTIVITY_FEED</span>
        <span className="text-optiq-success">[REC]</span>
      </div>
      <div className="space-y-4 flex-1">
        {logs.map((log, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="flex gap-4 md:gap-6 group cursor-default"
          >
            <span className="opacity-40 text-xs w-20 shrink-0 pt-0.5 font-mono">[{log.time}]</span>
            <span className={`text-sm md:text-base leading-relaxed ${log.success ? 'text-optiq-success' : ''} ${log.fading ? 'opacity-40' : ''}`}>
              {log.action}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
