import React from 'react';
import { BadgeDollarSign, CalendarCheck, Sparkles, SlidersHorizontal } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: CalendarCheck, value: '$0', label: 'Monthly Maintenance Fees', accent: '#3D7BB7' },
  { icon: BadgeDollarSign, value: '$0', label: 'Upfront Fees', accent: '#61AF39' },
  { icon: Sparkles, value: 'Custom', label: 'Programmes Available', accent: '#F88F2B' },
  { icon: SlidersHorizontal, value: 'Customized', label: 'Pricing for Tailored Solutions', accent: '#3D7BB7' },
];

export default function PricingHighlights() {
  return (
    <section id="pricing" className="scroll-mt-28 border-b border-slate-200 bg-white py-14 md:py-20">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#61AF39]">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            No monthly fees. No upfront fees.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            Standard Amenti programmes carry no monthly maintenance fees and no upfront fees. Custom
            programmes may require additional fees based on business, branding, and integration
            requirements.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => {
            const Icon = h.icon;
            return (
              <div
                key={h.label}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${h.accent}14`, color: h.accent }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{h.value}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{h.label}</p>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-relaxed text-slate-400">
          The zero-fee offer applies to upfront and monthly maintenance fees on standard programmes.
          Applicable transaction, currency conversion, card-related, or other service fees may still
          apply according to the provider’s terms.
        </p>
      </div>
    </section>
  );
}