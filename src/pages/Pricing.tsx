import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Info, ShieldCheck, Zap, Award } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import { useNavigate } from 'react-router-dom';

const pricingTiers = [
  {
    name: 'Starter',
    icon: <ShieldCheck className="w-6 h-6 text-slate-gray" />,
    description: 'Essential digital stewardship for simple sites and single-page apps.',
    prices: {
      monthly: { INR: 15000, USD: 199, GBP: 159 },
      annual: { INR: 12000, USD: 159, GBP: 127 }
    },
    features: [
      '1 Active Website Portal',
      '2-Hour Response Time SLA',
      'Core Security Audits & Updates',
      'SSL Certificate Management',
      'Monthly Health & Uptime Reports',
      'Standard Content Updates (Text/Image)'
    ],
    popular: false,
    color: 'border-black/5 bg-white'
  },
  {
    name: 'Growth',
    icon: <Zap className="w-6 h-6 text-optiq-gold-dark" />,
    description: 'Perfect for scaling operations, dynamic databases, and active teams.',
    prices: {
      monthly: { INR: 35000, USD: 450, GBP: 360 },
      annual: { INR: 28000, USD: 360, GBP: 288 }
    },
    features: [
      'Up to 3 Active Portals',
      '1-Hour Priority Response SLA',
      'Advanced Security & Vulnerability Scan',
      'Database Optimization & Caching',
      'Headless CMS Content Control',
      'Bi-Weekly SEO Audits & Analytics',
      'Dedicated Slack / WhatsApp Channel'
    ],
    popular: true,
    color: 'border-optiq-gold bg-ink-black text-white'
  },
  {
    name: 'Enterprise',
    icon: <Award className="w-6 h-6 text-optiq-gold" />,
    description: 'Custom setups, serverless integration, and high availability systems.',
    prices: {
      monthly: { INR: 80000, USD: 999, GBP: 799 },
      annual: { INR: 64000, USD: 799, GBP: 639 }
    },
    features: [
      'Unlimited Managed Portals',
      '15-Min Emergency Hot-Line SLA',
      'Custom API & Middleware Integrations',
      '24/7 Serverless Performance Guard',
      'Daily Off-Site Cloud Backups',
      'Full Technical Lead Oversight',
      'Monthly Security Penetration Test'
    ],
    popular: false,
    color: 'border-black/5 bg-white'
  }
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const { currency, symbol } = useCurrency();
  const navigate = useNavigate();

  const getPrice = (prices: typeof pricingTiers[0]['prices']) => {
    const amount = prices[billingCycle][currency];
    if (currency === 'INR') {
      return `₹${amount.toLocaleString('en-IN')}`;
    }
    return `${symbol}${amount}`;
  };

  return (
    <div className="w-full mx-auto px-6 sm:px-8 md:px-24 py-20 min-h-screen text-slate-gray">
      
      {/* Title & Introduction */}
      <div className="mb-16 flex flex-col md:flex-row md:justify-between md:items-end border-b border-black/10 pb-10">
        <div>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-medium tracking-tight text-ink-black mb-6 uppercase">Pricing Tiers</h1>
          <p className="text-xs md:text-sm tracking-[0.2em] uppercase font-bold text-slate-gray">• Transparent Operational Stewardship</p>
        </div>
        
        {/* Billing Cycle Switcher */}
        <div className="mt-8 md:mt-0 flex items-center bg-white/60 p-1.5 border border-black/5 rounded-full self-start">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${billingCycle === 'monthly' ? 'bg-ink-black text-white shadow-sm' : 'text-slate-gray hover:text-ink-black'}`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('annual')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5 cursor-pointer ${billingCycle === 'annual' ? 'bg-ink-black text-white shadow-sm' : 'text-slate-gray hover:text-ink-black'}`}
          >
            Annual
            <span className="text-[9px] bg-optiq-gold/20 text-optiq-gold-dark font-bold px-1.5 py-0.5 rounded-full shrink-0">
              -20%
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 items-stretch">
        {pricingTiers.map((tier, i) => {
          const isDark = tier.popular;
          return (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`border rounded-[32px] p-8 sm:p-10 shadow-level-1 hover:shadow-level-2 transition-all duration-300 flex flex-col justify-between relative ${tier.color}`}
            >
              {tier.popular && (
                <span className="absolute top-0 right-8 transform -translate-y-1/2 bg-optiq-gold text-ink-black text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm">
                  Most Popular
                </span>
              )}

              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className={`text-[13px] uppercase tracking-wider font-bold ${isDark ? 'text-optiq-gold' : 'text-slate-gray'}`}>
                    {tier.name} Package
                  </span>
                  {tier.icon}
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className={`text-4xl sm:text-5xl font-bold font-mono tracking-tight ${isDark ? 'text-white' : 'text-ink-black'}`}>
                      {getPrice(tier.prices)}
                    </span>
                    <span className="text-xs font-medium ml-2 uppercase tracking-wider opacity-60">/ month</span>
                  </div>
                  {billingCycle === 'annual' && (
                    <span className="text-[11px] text-optiq-gold font-semibold block mt-1">
                      Billed annually (save {symbol}{((tier.prices.monthly[currency] - tier.prices.annual[currency]) * 12).toLocaleString()}/yr)
                    </span>
                  )}
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed mb-8 border-b pb-6 ${isDark ? 'border-white/10 text-white/70' : 'border-black/5 text-slate-gray'}`}>
                  {tier.description}
                </p>

                <div className="space-y-4">
                  <span className={`text-xs font-bold uppercase tracking-wider block ${isDark ? 'text-optiq-gold' : 'text-ink-black'}`}>
                    What's Included:
                  </span>
                  <ul className="space-y-3.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-xs sm:text-sm">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-optiq-gold' : 'text-optiq-gold-dark'}`} />
                        <span className={isDark ? 'text-white/80' : 'text-slate-gray'}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10">
                <button
                  onClick={() => navigate('/contact')}
                  className={`w-full py-4 rounded-2xl text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all hover:scale-[0.98] cursor-pointer ${
                    isDark
                      ? 'bg-white text-ink-black hover:bg-canvas-cream'
                      : 'bg-ink-black text-white hover:bg-optiq-gold hover:text-ink-black'
                  }`}
                >
                  Deploy {tier.name} Tier
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pricing Policy Disclaimer */}
      <div className="bg-white border border-black/5 rounded-[32px] p-8 sm:p-10 shadow-level-1 max-w-4xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-6 text-sm">
        <div className="w-12 h-12 rounded-2xl bg-optiq-gold/10 flex items-center justify-center text-optiq-gold-dark shrink-0">
          <Info className="w-6 h-6" />
        </div>
        <div>
          <h4 className="text-[16px] font-bold text-ink-black uppercase mb-2">Stewardship Agreement Note</h4>
          <p className="leading-relaxed mb-3">
            All prices are tax-inclusive. Our <strong>7-day onboarding guarantee</strong> ensures that we set up your analytics, verify form submissions, audits, and security systems within the first week of active subscription, or you receive a full refund.
          </p>
          <p className="leading-relaxed">
            Need custom service level agreements (SLAs), dedicated servers, or high-volume API middleware connections? We build bespoke operational contracts for specific client scenarios. <span onClick={() => navigate('/contact')} className="text-optiq-gold-dark font-bold hover:underline cursor-pointer">Initiate custom contract request →</span>
          </p>
        </div>
      </div>

    </div>
  );
}
