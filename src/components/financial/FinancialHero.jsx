import React from 'react';
import GlobeVisualization from '@/components/hero/GlobeVisualization';
import CardMockups from '@/components/financial/CardMockups';
import PricingBadge from '@/components/financial/PricingBadge';

export default function FinancialHero() {
  return (
    <section className="relative overflow-hidden bg-[#04101F] text-white">
      <div className="pointer-events-none absolute -left-24 -top-32 h-96 w-96 rounded-full bg-[#3D7BB7]/25 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-[#61AF39]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#F88F2B]/15 blur-3xl" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container relative mx-auto px-5 py-14 md:px-6 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#61AF39]">
              Your Global Financial Ecosystem
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              Send Money. Pay Globally.{' '}
              <span className="bg-gradient-to-r from-[#61AF39] via-[#7CC24F] to-[#F88F2B] bg-clip-text text-transparent">
                Do More.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Discover international payment solutions, virtual and physical cards, business payment
              tools, and innovative financial technology programmes designed for individuals,
              businesses, and institutions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#personal"
                className="inline-flex items-center justify-center rounded-xl bg-[#3D7BB7] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#3D7BB7]/25 transition hover:bg-[#3270A8]"
              >
                Explore Financial Solutions
              </a>
              <a
                href="#partner"
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Become a Partner
              </a>
            </div>

            <div className="mt-6">
              <PricingBadge tone="dark">No upfront fees · No monthly maintenance fees</PricingBadge>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-white/50">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#61AF39]" /> Provider approval required
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3D7BB7]" /> KYC and AML aligned
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F88F2B]" /> Global card acceptance
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[420px]">
            <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 scale-90 opacity-30 sm:block">
              <GlobeVisualization />
            </div>
            <div className="relative z-10">
              <CardMockups />
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-3xl text-[11px] leading-relaxed text-white/40">
          Conceptual product visuals. Card and application designs shown are illustrative and not
          final. Financial programmes are offered with Amenti S.A., subject to provider approval,
          eligibility checks, and commercial agreement.
        </p>
      </div>
    </section>
  );
}