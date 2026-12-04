import React from 'react';
import { CreditCard, Smartphone, Globe2, Snowflake, Wallet, BarChart3 } from 'lucide-react';
import PricingBadge from '@/components/financial/PricingBadge';

const CAPABILITIES = [
  { icon: Globe2, title: 'International spending', text: 'Pay in local currency wherever major cards are accepted.' },
  { icon: Smartphone, title: 'Mobile wallet ready', text: 'Add your card to mobile wallets for tap-to-pay checkout.' },
  { icon: Snowflake, title: 'Instant freeze', text: 'Lock, unlock, and replace cards from your account in seconds.' },
  { icon: Wallet, title: 'Multi-currency', text: 'Hold and spend across supported currencies from one balance.' },
  { icon: BarChart3, title: 'Live controls', text: 'Set merchant, category, and monthly spending limits.' },
  { icon: CreditCard, title: 'Family cards', text: 'Issue additional cards to trusted family members.' },
];

export default function CardsShowcase() {
  return (
    <section id="cards" className="scroll-mt-28 bg-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#61AF39]">
              Virtual &amp; Physical Cards
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              One account. Every way to pay.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-500">
              Issue a virtual card instantly for online payments, and order a physical card for
              everyday spending, travel, and cash withdrawals where supported. Both are managed from
              the same Taper Payer account.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <PricingBadge tone="green">No upfront fees</PricingBadge>
              <PricingBadge tone="blue">No monthly maintenance fees</PricingBadge>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Standard programmes only. Card issuance, transaction, currency conversion, and other
              service fees may apply according to the provider’s terms.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#61AF39]/10 text-[#61AF39]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">Virtual card</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  Issued instantly for online checkout, subscriptions, and one-off payments. Ideal
                  for travel bookings and secure e-commerce.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3D7BB7]/10 text-[#3D7BB7]">
                  <CreditCard className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">Physical card</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
                  A contactless card for in-store payments, travel, and ATM access where the
                  programme supports it. Delivered after approval.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {CAPABILITIES.map((c) => {
                const Icon = c.icon;
                return (
                  <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                    <Icon className="h-5 w-5 text-[#3D7BB7]" />
                    <h4 className="mt-3 text-sm font-semibold text-slate-900">{c.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{c.text}</p>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 rounded-xl border border-[#F88F2B]/30 bg-[#F88F2B]/5 px-4 py-3 text-xs leading-relaxed text-slate-600">
              Card features, limits, and availability vary by programme and country, and are
              confirmed only after provider approval.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}