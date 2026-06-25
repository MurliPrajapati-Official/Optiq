import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, CheckCircle, Video, Globe } from 'lucide-react';

const days = [
  { id: 1, name: 'Mon', date: 'Jun 22', slots: ['10:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'] },
  { id: 2, name: 'Tue', date: 'Jun 23', slots: ['09:00 AM', '11:00 AM', '01:30 PM', '03:00 PM', '05:00 PM'] },
  { id: 3, name: 'Wed', date: 'Jun 24', slots: ['10:30 AM', '12:00 PM', '02:30 PM', '04:00 PM'] },
  { id: 4, name: 'Thu', date: 'Jun 25', slots: ['09:30 AM', '11:30 AM', '01:00 PM', '03:30 PM', '05:30 PM'] },
  { id: 5, name: 'Fri', date: 'Jun 26', slots: ['10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM'] }
];

export default function BookCallWidget() {
  const [selectedDay, setSelectedDay] = useState(days[0]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Select Day/Time, 2: Form, 3: Success
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const handleBook = () => {
    const newErrors: typeof errors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStep(3);
  };

  const resetWidget = () => {
    setSelectedSlot(null);
    setFormData({ name: '', email: '', company: '' });
    setErrors({});
    setStep(1);
  };

  return (
    <section id="calendly-booking" className="py-20 max-w-5xl mx-auto mt-16 mb-20">
      <div className="text-left mb-12 pl-6">
        <div className="flex justify-start items-center eyebrow text-slate-gray mb-4">
          <span className="eyebrow-dot">•</span> SCHEDULE A SESSION
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium uppercase tracking-tight text-ink-black">
          Book a Free Strategy Call
        </h2>
        <p className="mt-4 text-slate-gray max-w-xl text-sm sm:text-base">
          Select a convenient slot for a 30-minute consultation with our lead software architect.
        </p>
      </div>

      <div className="bg-white border border-black/5 rounded-[32px] shadow-level-2 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[500px]">
        {/* Left Info Panel */}
        <div className="md:col-span-5 bg-ink-black text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#2A2A28] to-ink-black opacity-80"></div>
          
          <div className="relative z-10 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-optiq-gold bg-optiq-gold/15 px-3 py-1 rounded-full">
                Free Call
              </span>
              <h3 className="text-2xl font-bold uppercase mt-4 text-white">Strategy & Audit Call</h3>
            </div>
            
            <div className="space-y-4 text-sm text-white/85">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-optiq-gold shrink-0" />
                <span>30 Minutes duration</span>
              </div>
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5 text-optiq-gold shrink-0" />
                <span>Google Meet video conference</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-optiq-gold shrink-0" />
                <span>Active Coverage: IST / GMT / EST</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-white/10 text-xs text-white/50 leading-relaxed">
            Reviewing your existing site or app during the call. No hard sales pitch, just actionable solutions.
          </div>
        </div>

        {/* Right Interaction Panel */}
        <div className="md:col-span-7 p-4 sm:p-10 flex flex-col justify-center bg-lifted-cream">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-gray block mb-4">
                    1. Select a Date
                  </label>
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
                    {days.map((day) => {
                      const isSelected = selectedDay.id === day.id;
                      return (
                        <button
                          key={day.id}
                          type="button"
                          onClick={() => {
                            setSelectedDay(day);
                            setSelectedSlot(null);
                          }}
                          className={`flex flex-col items-center py-3 rounded-2xl border text-center transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-ink-black border-ink-black text-white shadow-level-1'
                              : 'bg-white border-black/5 hover:border-black/25 text-ink-black'
                          }`}
                        >
                          <span className="text-[10px] uppercase tracking-wider opacity-60 font-bold">{day.name}</span>
                          <span className="text-[14px] sm:text-[16px] font-bold mt-1">{day.date.split(' ')[1]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-gray block mb-4">
                    2. Select a Time ({selectedDay.date})
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {selectedDay.slots.map((slot) => {
                      const isSelected = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-3 rounded-xl border text-center text-xs font-semibold tracking-wider transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-optiq-gold text-ink-black border-optiq-gold shadow-level-1 font-bold'
                              : 'bg-white border-black/5 hover:border-black/25 text-slate-gray'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    disabled={!selectedSlot}
                    onClick={() => setStep(2)}
                    className="px-6 py-3.5 bg-ink-black text-white rounded-full text-sm font-semibold tracking-wider hover:bg-optiq-gold hover:text-ink-black hover:scale-[0.98] transition-all disabled:opacity-40 disabled:hover:bg-ink-black disabled:hover:text-white disabled:hover:scale-100 cursor-pointer"
                  >
                    Next Step →
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                <div className="flex justify-between items-center pb-3 border-b border-black/5">
                  <span className="text-xs font-bold text-slate-gray uppercase">
                    Confirming Slot: {selectedDay.date} @ {selectedSlot}
                  </span>
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-optiq-gold font-bold hover:underline"
                  >
                    Change Slot
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-ink-black block mb-2">Your Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="e.g. John Doe"
                      className={`w-full bg-white border ${
                        errors.name ? 'border-signal-orange' : 'border-black/10 focus:border-black/30'
                      } rounded-2xl px-4 py-3.5 text-sm focus:outline-none transition-colors`}
                    />
                    {errors.name && <span className="text-xs text-signal-orange mt-1.5 block">{errors.name}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ink-black block mb-2">Work Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="e.g. john@yourcompany.com"
                      className={`w-full bg-white border ${
                        errors.email ? 'border-signal-orange' : 'border-black/10 focus:border-black/30'
                      } rounded-2xl px-4 py-3.5 text-sm focus:outline-none transition-colors`}
                    />
                    {errors.email && <span className="text-xs text-signal-orange mt-1.5 block">{errors.email}</span>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-ink-black block mb-2">Company Name (Optional)</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Acme Corp"
                      className="w-full bg-white border border-black/10 focus:border-black/30 rounded-2xl px-4 py-3.5 text-sm focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3.5 bg-transparent border border-black/10 hover:border-black/30 text-ink-black rounded-full text-sm font-semibold tracking-wider hover:bg-black/5 transition-all cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleBook}
                    className="px-6 py-3.5 bg-ink-black text-white rounded-full text-sm font-semibold tracking-wider hover:bg-optiq-gold hover:text-ink-black hover:scale-[0.98] transition-all cursor-pointer"
                  >
                    Confirm Booking
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-left py-8 space-y-6 flex flex-col items-start"
              >
                <div className="w-16 h-16 bg-optiq-gold-light/30 border border-optiq-gold/40 rounded-full flex items-center justify-center text-optiq-gold-dark">
                  <CheckCircle className="w-8 h-8" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold uppercase text-ink-black">Call Scheduled!</h4>
                  <p className="text-slate-gray text-sm max-w-md">
                    A confirmation email and Google Meet calendar invitation have been dispatched to <span className="font-semibold text-ink-black">{formData.email}</span>.
                  </p>
                </div>

                <div className="bg-canvas-cream/50 rounded-2xl p-5 text-left max-w-sm text-xs space-y-2.5 border border-black/5 w-full">
                  <div className="flex justify-between">
                    <span className="text-slate-gray">Meeting Title:</span>
                    <span className="font-semibold text-ink-black text-right">Optiq Solutions Strategy Call</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-gray">Assigned to:</span>
                    <span className="font-semibold text-ink-black text-right">Murli Prajapati</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-gray">Selected Date:</span>
                    <span className="font-semibold text-ink-black text-right">{selectedDay.date}, 2026</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-gray">Selected Time:</span>
                    <span className="font-semibold text-ink-black text-right">{selectedSlot} (IST)</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={resetWidget}
                  className="px-6 py-2.5 border border-black/15 rounded-full text-xs font-semibold text-slate-gray hover:text-ink-black hover:border-black/30 hover:bg-black/5 transition-colors cursor-pointer"
                >
                  Schedule Another Session
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
