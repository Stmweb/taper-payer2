import React from 'react';
import { motion } from 'framer-motion';
import { Send, CreditCard, ArrowLeftRight, MoreHorizontal, Wifi } from 'lucide-react';

const PHONE_ACTIONS = [
  { label: 'Send Money', icon: Send },
  { label: 'Cards', icon: CreditCard },
  { label: 'Transfer', icon: ArrowLeftRight },
  { label: 'More', icon: MoreHorizontal },
];

function Globe() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="globeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2479C2" />
          <stop offset="100%" stopColor="#61AF39" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="86" fill="url(#globeGrad)" opacity="0.12" />
      <circle cx="100" cy="100" r="86" fill="none" stroke="url(#globeGrad)" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="100" cy="100" rx="40" ry="86" fill="none" stroke="url(#globeGrad)" strokeWidth="1.2" opacity="0.45" />
      <ellipse cx="100" cy="100" rx="70" ry="86" fill="none" stroke="url(#globeGrad)" strokeWidth="1.2" opacity="0.3" />
      <path d="M14 100h172" stroke="url(#globeGrad)" strokeWidth="1.2" opacity="0.4" />
      <path d="M30 60h140M30 140h140" stroke="url(#globeGrad)" strokeWidth="1.2" opacity="0.28" />
    </svg>
  );
}

function Card({ className, style, number }) {
  return (
    <div
      className={`absolute w-[228px] h-[144px] rounded-2xl p-4 text-white shadow-2xl ${className}`}
      style={{ background: 'linear-gradient(135deg, #2479C2 0%, #4C6FE0 55%, #7C3AED 100%)', ...style }}
    >
      <div className="flex items-start justify-between">
        <span className="text-base font-bold tracking-tight">Amenti</span>
        <Wifi className="w-5 h-5 rotate-90 opacity-90" />
      </div>
      <div className="mt-6 w-9 h-6 rounded-md bg-white/30" />
      <div className="mt-3 flex items-end justify-between">
        <span className="text-xs tracking-[0.2em] opacity-90">•••• {number}</span>
        <span className="text-[9px] font-semibold tracking-wider opacity-80">TAPER PAYER</span>
      </div>
    </div>
  );
}

export default function FintechHeroVisual() {
  return (
    <div className="relative h-[420px] sm:h-[440px] w-full max-w-[460px] mx-auto">
      <div className="absolute -top-6 right-0 w-[300px] h-[300px] sm:w-[340px] sm:h-[340px]">
        <Globe />
      </div>

      {/* Phone mockup */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute left-2 sm:left-6 top-4 w-[186px] rounded-[2rem] bg-slate-900 p-2 shadow-2xl"
      >
        <div className="rounded-[1.6rem] overflow-hidden" style={{ background: 'linear-gradient(160deg, #2479C2 0%, #1d5fa0 100%)' }}>
          <div className="px-4 pt-5 pb-4 text-white">
            <p className="text-[10px] text-white/70">Available Balance</p>
            <p className="text-xl font-bold mt-0.5">$3,250.00</p>
          </div>
          <div className="bg-white rounded-t-2xl px-3 pt-4 pb-3">
            <div className="grid grid-cols-4 gap-1">
              {PHONE_ACTIONS.map((action) => {
                const Icon = action.icon;
                return (
                  <div key={action.label} className="flex flex-col items-center gap-1">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
                      <Icon className="w-4 h-4" style={{ color: '#2479C2' }} />
                    </div>
                    <span className="text-[8px] text-slate-500 text-center leading-tight">{action.label}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-2/3 rounded-full bg-slate-100" />
              <div className="h-2 w-1/2 rounded-full bg-slate-100" />
              <div className="h-2 w-3/5 rounded-full bg-slate-100" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="absolute right-0 bottom-8 w-[260px] h-[210px]"
      >
        <Card className="right-6 bottom-12 rotate-[-14deg]" number="4821" style={{ opacity: 0.95 }} />
        <Card className="right-0 bottom-0 rotate-[6deg]" number="7390" />
      </motion.div>

      <p className="absolute bottom-0 left-0 text-[11px] text-slate-400">
        Conceptual app and card mockups
      </p>
    </div>
  );
}