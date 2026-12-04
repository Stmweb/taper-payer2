import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, CreditCard, Share2, Code2, Landmark } from 'lucide-react';
import FintechHeroVisual from '@/components/home/FintechHeroVisual';
import FintechSolutionCards from '@/components/home/FintechSolutionCards';

const TAPER_LOGO = 'https://media.base44.com/images/public/695c31d62d68bbb4ef8cc5b3/1bfa6df02_TaperPayerVeryGood.png';

const CAPABILITIES = [
  { label: 'International Payments', icon: Globe },
  { label: 'Virtual & Physical Cards', icon: CreditCard },
  { label: 'White-Label Solutions', icon: Share2 },
  { label: 'API Integration', icon: Code2 },
  { label: 'Business & Institutional Programmes', icon: Landmark },
];

const BLOB = 'M45.7,-62.3C58.9,-52.4,69.4,-38.6,74.1,-22.9C78.8,-7.2,77.6,10.4,71.2,25.8C64.8,41.2,53.2,54.4,39.3,62.6C25.4,70.8,9.2,74,-6.6,73.4C-22.4,72.8,-37.8,68.4,-50.6,59.4C-63.4,50.4,-73.6,36.8,-78.2,21.2C-82.8,5.6,-81.8,-12,-74.4,-26.4C-67,-40.8,-53.2,-52,-38.6,-61.4C-24,-70.8,-9.6,-78.4,4.6,-80.4C18.8,-82.4,32.5,-72.2,45.7,-62.3Z';

function Wave({ id, className, from, to, opacity }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={{ opacity }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <path d={BLOB} fill={`url(#${id})`} transform="translate(100 100)" />
    </svg>
  );
}

function AmentiMark() {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
        style={{ background: 'linear-gradient(135deg, #2479C2 0%, #7C3AED 100%)' }}
      >
        A
      </div>
      <div className="leading-tight">
        <p className="text-sm font-bold text-slate-800">Amenti</p>
        <p className="text-[10px] uppercase tracking-wider text-slate-500">Financial Solutions</p>
      </div>
    </div>
  );
}

export default function GlobalFintechSection() {
  return (
    <section className="container mx-auto px-4 md:px-6 py-16">
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-100 bg-white px-6 py-8 md:px-12 md:py-10 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.55)]">
        <Wave id="finWaveA" className="-top-28 -right-24 w-[380px] h-[380px]" from="#2479C2" to="#61AF39" opacity={0.16} />
        <Wave id="finWaveB" className="-bottom-32 -left-24 w-[300px] h-[300px]" from="#61AF39" to="#2479C2" opacity={0.12} />

        <div className="relative z-10">
          {/* Lockup */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <img src={TAPER_LOGO} alt="Taper Payer" className="h-12 w-auto" />
            <div className="flex items-center gap-4">
              <div className="hidden sm:block h-9 w-px bg-slate-200" />
              <span className="hidden sm:block text-xs text-slate-400">Powered by</span>
              <AmentiMark />
            </div>
          </div>

          {/* Hero */}
          <div className="grid items-center gap-10 lg:grid-cols-2 pt-10 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight">
                Send Money, Pay Globally, and <span style={{ color: '#61AF39' }}>Do More.</span>
              </h2>
              <p className="mt-5 text-lg text-slate-600 max-w-lg">
                International payment solutions for individuals, businesses, and financial institutions.
              </p>
            </motion.div>

            <FintechHeroVisual />
          </div>

          {/* Solutions */}
          <FintechSolutionCards />

          {/* Capabilities */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 border-t border-slate-100 pt-10 mt-10">
            {CAPABILITIES.map((capability) => {
              const Icon = capability.icon;
              return (
                <div key={capability.label} className="flex flex-col items-center text-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-slate-50 flex items-center justify-center">
                    <Icon className="w-5 h-5" style={{ color: '#2479C2' }} />
                  </div>
                  <span className="text-xs font-medium text-slate-600 leading-snug">{capability.label}</span>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-10 flex justify-center">
            <Link
              to="/financial-solutions"
              className="group inline-flex items-center justify-between gap-6 rounded-2xl px-8 py-4 text-white font-bold text-base md:text-lg shadow-lg transition-transform hover:scale-[1.02]"
              style={{ background: 'linear-gradient(90deg, #61AF39 0%, #2479C2 100%)' }}
            >
              Explore Taper Payer Solutions
              <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-slate-900 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}