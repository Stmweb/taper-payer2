import React from 'react';
import { Palette, Layers, ShieldCheck, Plug, Rocket, Users } from 'lucide-react';
import PricingBadge from '@/components/financial/PricingBadge';

const ITEMS = [
  { icon: Palette, title: 'Your brand, front to back', text: 'Cards, app screens, and communications presented under your name.' },
  { icon: Layers, title: 'Configurable products', text: 'Card tiers, limits, and fee structures shaped around your customers.' },
  { icon: ShieldCheck, title: 'Onboarding and compliance', text: 'Identity verification and monitoring flows built into the programme.' },
  { icon: Plug, title: 'API and webhooks', text: 'Programmatic access for account creation, card issuing, and events.' },
  { icon: Users, title: 'Programme support', text: 'A named team for launch, operations, and escalation.' },
  { icon: Rocket, title: 'Fast go-live', text: 'A guided path from commercial agreement to first live transaction.' },
];

export default function WhiteLabelSection() {
  return (
    <section id="white-label" className="relative scroll-mt-28 overflow-hidden bg-[#061423] py-16 text-white md:py-24">
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#3D7BB7]/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#61AF39]/20 blur-3xl" />

      <div className="container relative mx-auto px-5 md:px-6">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#F88F2B]">
            White-Label Fintech
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Launch your own financial programme.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/65">
            Banks, money transfer operators, telecoms, and fintechs can bring cards, wallets, and
            cross-border payments to market under their own brand, using Taper Payer and our
            programme partners as the operating layer.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((i) => {
            const Icon = i.icon;
            return (
              <div
                key={i.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-white/20 hover:bg-white/10"
              >
                <Icon className="h-5 w-5 text-[#61AF39]" />
                <h3 className="mt-4 font-semibold">{i.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/55">{i.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <PricingBadge tone="dark">Custom programme pricing</PricingBadge>
            <h3 className="mt-3 text-lg font-semibold">Building a programme of your own?</h3>
            <p className="mt-1 text-sm text-white/55">
              Share your objectives and we will prepare an indicative programme outline.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/45">
              Standard white-label programmes carry no upfront or monthly maintenance fees. Custom
              builds are quoted separately based on branding and integration scope.
            </p>
          </div>
          <a
            href="#partner"
            className="inline-flex flex-shrink-0 items-center justify-center rounded-xl bg-[#F88F2B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e07d1d]"
          >
            Become a Partner
          </a>
        </div>
      </div>
    </section>
  );
}