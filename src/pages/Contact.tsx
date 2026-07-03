import { motion } from 'motion/react';
import { useState } from 'react';
import AnimatedContent from "../components/AnimatedContent";

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function Contact() {
  const [formData, setFormData] = useState({ entity: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errors, setErrors] = useState<{ entity?: string; email?: string; message?: string }>({});
  const [submissionError, setSubmissionError] = useState<string>('');

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!formData.entity.trim()) newErrors.entity = 'Entity name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email address.';
    if (!formData.message.trim()) newErrors.message = 'Please describe your operational challenges.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setStatus('submitting');
    setSubmissionError('');

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: "c5995066-5180-495e-a8db-e05694982983",
          name: formData.entity,
          email: formData.email,
          message: formData.message,
          subject: `New Consultation Request from ${formData.entity}`
        })
      });

      const data = await response.json();
      if (data.success) {
        setStatus('success');
      } else {
        setStatus('error');
        setSubmissionError(data.message || 'Submission failed.');
      }
    } catch (err) {
      console.error("Form submission error:", err);
      setStatus('error');
      setSubmissionError('Network error. Please try again later.');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-24 py-24 min-h-screen overflow-x-hidden">
      
      {/* Header Section */}
      <div className="mb-20 flex flex-col items-start text-left pl-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center eyebrow text-slate-gray mb-4"
        >
          <span className="eyebrow-dot">•</span> CHANNELS
        </motion.div>
        
        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black max-w-3xl leading-[1.1]">
          Initiate Consultation
        </h1>
        <p className="mt-6 text-lg text-slate-gray max-w-2xl font-[450]">
          Whether you're looking to build a professional website, develop custom software, implement AI-powered solutions, or accelerate your digital growth, Optiq Solutions is here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
        
        {/* Form Column */}
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          delay={0.1}
          className="order-2 md:order-1"
        >
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-lifted-cream radius-stadium p-10 md:p-14 text-center shadow-level-1"
            >
              <div className="w-16 h-16 radius-circle bg-signal-orange/10 mx-auto mb-6 flex items-center justify-center">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-signal-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
              <h3 className="text-2xl font-medium text-ink-black mb-4">Request Transmitted</h3>
              <p className="text-slate-gray font-[450] text-lg max-w-sm mx-auto">
                Your consultation request has been logged. A senior operations manager will respond within 4 hours.
              </p>
            </motion.div>
          ) : (
            <form className="space-y-8 max-w-[500px]" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col">
                <label className="text-[14px] font-[500] text-ink-black mb-2">Entity Name</label>
                <input
                  type="text"
                  value={formData.entity}
                  onChange={(e) => { setFormData({ ...formData, entity: e.target.value }); setErrors({ ...errors, entity: undefined }); }}
                  className={`w-full border-b-[1.5px] ${errors.entity ? 'border-signal-orange' : 'border-ink-black/20 focus:border-ink-black'} bg-transparent px-0 py-3 text-[18px] text-ink-black focus:outline-none transition-colors placeholder:text-slate-gray/50 font-[450]`}
                  placeholder="Business or Organization"
                />
                {errors.entity && <span className="text-sm text-signal-orange mt-2">{errors.entity}</span>}
              </div>
              
              <div className="flex flex-col">
                <label className="text-[14px] font-[500] text-ink-black mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => { setFormData({ ...formData, email: e.target.value }); setErrors({ ...errors, email: undefined }); }}
                  className={`w-full border-b-[1.5px] ${errors.email ? 'border-signal-orange' : 'border-ink-black/20 focus:border-ink-black'} bg-transparent px-0 py-3 text-[18px] text-ink-black focus:outline-none transition-colors placeholder:text-slate-gray/50 font-[450]`}
                  placeholder="you@company.com"
                />
                {errors.email && <span className="text-sm text-signal-orange mt-2">{errors.email}</span>}
              </div>
              
              <div className="flex flex-col">
                <label className="text-[14px] font-[500] text-ink-black mb-2">Current Infrastructure Status</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => { setFormData({ ...formData, message: e.target.value }); setErrors({ ...errors, message: undefined }); }}
                  className={`w-full border-b-[1.5px] ${errors.message ? 'border-signal-orange' : 'border-ink-black/20 focus:border-ink-black'} bg-transparent px-0 py-3 text-[18px] text-ink-black focus:outline-none transition-colors placeholder:text-slate-gray/50 resize-none font-[450]`}
                  placeholder="Describe the current operational challenges..."
                />
                {errors.message && <span className="text-sm text-signal-orange mt-2">{errors.message}</span>}
              </div>
              
              {status === 'error' && (
                <div className="p-4 bg-signal-orange/10 border border-signal-orange text-signal-orange text-xs font-semibold uppercase tracking-wider">
                  Transmission failed: {submissionError}
                </div>
              )}

              <button
                type="button"
                onClick={handleSubmit}
                disabled={status === 'submitting'}
                className="inline-block bg-ink-black text-white radius-button px-8 py-4 text-[16px] font-medium hover:scale-[0.98] transition-transform disabled:opacity-50 disabled:hover:scale-100 mt-4 cursor-pointer"
              >
                {status === 'submitting' ? 'Transmitting...' : 'Transmit Request'}
              </button>
            </form>
          )}
        </AnimatedContent>

        {/* Info Column */}
        <AnimatedContent
          distance={100}
          direction="vertical"
          duration={0.8}
          delay={0.2}
          className="order-1 md:order-2 space-y-12"
        >
           <div>
             <h4 className="text-[14px] uppercase tracking-[0.04em] font-bold text-slate-gray mb-3">Direct Channel</h4>
             <a href="mailto:hello.optiq@gmail.com" className="text-2xl sm:text-3xl font-medium text-ink-black hover:text-optiq-gold transition-colors block mb-2">
               hello.optiq@gmail.com
             </a>
             <a href="tel:+919084075XXX" className="text-xl sm:text-2xl font-medium text-ink-black hover:text-optiq-gold transition-colors block mb-2 font-mono">
               +91 9084075XXX
             </a>
             <span className="text-sm font-bold text-slate-gray block">@optiqsolutions</span>
           </div>
           
           <div className="bg-lifted-cream radius-stadium p-5 sm:p-8 shadow-level-1 mt-12 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-canvas-cream radius-circle -mr-10 -mt-10 opacity-50"></div>
             <h4 className="text-[14px] uppercase tracking-[0.04em] font-bold text-slate-gray mb-4 relative z-10">SLA Notice</h4>
             <p className="text-[16px] text-ink-black font-[450] leading-[1.5] relative z-10 mb-4">
               All consultation requests are reviewed by a senior operations manager. Expected response time is &lt; 4 hours during standard operational windows.
             </p>
             <div className="text-[13px] text-optiq-gold-dark font-semibold uppercase tracking-wider relative z-10 flex items-center gap-1.5 border-t border-black/5 pt-4">
               <span className="w-2 h-2 rounded-full bg-optiq-gold animate-pulse"></span>
               We work across IST / GMT / EST
             </div>
           </div>
        </AnimatedContent>
      </div>

    </div>
  );
}
