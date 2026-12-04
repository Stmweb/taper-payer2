import React from 'react';
import { ArrowRight, Globe2 } from 'lucide-react';

export default function PricingBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0B2545] via-[#123A63] to-[#2F6B3A] py-14 text-white md:py-16">
      <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#61AF39]/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[#3D7BB7]/30 blur-3xl" />

      <div className="container relative mx-auto px-5 md:px-6">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">
              <Globe2 className="h-3.5 w-3.5 text-[#61AF39]" /> Amenti Programme Pricing
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              Global Financial Solutions. Without the Monthly Fees.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">
              Access standard financial programmes without upfront costs or monthly maintenance
              fees. Need a customized programme for your business? Our team can help you explore a
              tailored solution.
            </p>
          </div>

          <a
            href="#membership"
            className="inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#0B2545] shadow-lg transition hover:bg-[#61AF39] hover:text-white"
          >
            Explore Our Solutions
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}