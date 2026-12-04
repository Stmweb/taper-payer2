import React from 'react';
import { motion } from 'framer-motion';

export default function CardMockups() {
  return (
    <div className="relative mx-auto h-[400px] w-full max-w-[380px]">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute left-1/2 top-0 h-[344px] w-[188px] -translate-x-1/2 rounded-[28px] p-[6px]"
        style={{ background: 'linear-gradient(160deg,#1E293B,#0B1220)', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.8)' }}
      >
        <div className="h-full w-full rounded-[23px] bg-gradient-to-b from-[#0B2A4A] to-[#061423] px-3 pb-3 pt-5">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-bold tracking-[0.2em] text-white/70">TAPER PAYER</span>
            <div className="h-3.5 w-3.5 rounded-full bg-[#61AF39]/80" />
          </div>
          <p className="mt-4 text-[7px] uppercase tracking-[0.18em] text-white/40">Available balance</p>
          <p className="text-lg font-bold text-white">$8,420.50</p>
          <div className="mt-3 flex gap-1.5">
            {['Send', 'Cards', 'Top up'].map((a) => (
              <div key={a} className="flex-1 rounded-lg bg-white/10 py-1.5 text-center text-[7px] font-semibold text-white/85">{a}</div>
            ))}
          </div>
          <div className="mt-3 space-y-2 rounded-xl bg-white/5 p-2">
            {[
              { label: 'Card payment', value: '-$42.00', color: '#3D7BB7' },
              { label: 'Transfer received', value: '+$250.00', color: '#61AF39' },
              { label: 'Card top up', value: '+$100.00', color: '#F88F2B' },
            ].map((t) => (
              <div key={t.label} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: t.color, opacity: 0.4 }} />
                  <span className="text-[7px] text-white/75">{t.label}</span>
                </div>
                <span className="text-[7px] font-semibold text-white/85">{t.value}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-[6px] uppercase tracking-[0.14em] text-white/30">Conceptual design</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24, rotate: 16 }}
        animate={{ opacity: 1, x: 0, rotate: 8 }}
        transition={{ duration: 0.9, delay: 0.35, ease: 'easeOut' }}
        className="absolute right-0 top-10 h-[124px] w-[196px] rounded-2xl p-3.5"
        style={{
          background: 'linear-gradient(135deg, #0F3D2A 0%, #1F6B45 50%, #61AF39 100%)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 24px 46px -16px rgba(0,0,0,0.65)',
        }}
      >
        <div className="flex items-start justify-between">
          <span className="text-[8px] font-bold tracking-[0.2em] text-white/85">TAPER PAYER</span>
          <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[6px] font-bold uppercase tracking-[0.12em] text-white/85">Virtual</span>
        </div>
        <p className="mt-6 font-mono text-[9px] tracking-[0.14em] text-white/80">•••• •••• •••• 7319</p>
        <div className="mt-3 flex items-end justify-between">
          <span className="text-[6px] uppercase tracking-[0.14em] text-white/55">Member name</span>
          <span className="text-[6px] uppercase tracking-[0.14em] text-white/55">09/29</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -24, rotate: -18 }}
        animate={{ opacity: 1, x: 0, rotate: -9 }}
        transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }}
        className="absolute bottom-2 left-0 h-[128px] w-[206px] rounded-2xl p-3.5"
        style={{
          background: 'linear-gradient(135deg, #0A2340 0%, #14476F 45%, #3D7BB7 100%)',
          border: '1px solid rgba(255,255,255,0.2)',
          boxShadow: '0 26px 50px -16px rgba(0,0,0,0.7)',
        }}
      >
        <div className="flex items-start justify-between">
          <span className="text-[8px] font-bold tracking-[0.2em] text-white/85">TAPER PAYER</span>
          <div className="h-4 w-6 rounded-[3px] bg-gradient-to-br from-[#F3D99B] to-[#C89B3E]" />
        </div>
        <p className="mt-6 font-mono text-[9px] tracking-[0.14em] text-white/80">•••• •••• •••• 4821</p>
        <div className="mt-3 flex items-end justify-between">
          <span className="text-[6px] uppercase tracking-[0.14em] text-white/55">Physical card</span>
          <span className="h-3 w-6 rounded-sm bg-[#F88F2B]/80" />
        </div>
      </motion.div>
    </div>
  );
}