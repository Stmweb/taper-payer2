import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import PricingBadge from '@/components/financial/PricingBadge';
import { feeBullets, findProduct, money } from '@/lib/financialPricing';

const TIERS = [
  { tier: 'individual', accent: '#3D7BB7', tone: 'blue', cta: 'Get Started', badge: 'No upfront · No monthly fees' },
  { tier: 'corporate', accent: '#61AF39', tone: 'green', cta: 'Get Started', badge: 'Standard programmes at $0' },
  { tier: 'institutional', accent: '#F88F2B', tone: 'orange', cta: 'Request a Custom Quote', badge: 'Custom programmes available' },
];

export default function MembershipPricing({ products }) {
  return (
    <section id="membership" className="scroll-mt-28 bg-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#3D7BB7]">
            Membership Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Choose the membership that fits
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            No monthly maintenance fees and no upfront fees on standard Amenti programmes, for
            individuals, businesses, and institutions.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {TIERS.map((t) => {
            const product = findProduct(products, t.tier);
            if (!product) return null;
            const bullets = feeBullets(product);
            return (
              <article
                key={t.tier}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:p-8"
                style={{ borderTopWidth: 4, borderTopColor: t.accent }}
              >
                <PricingBadge tone={t.tone}>{t.badge}</PricingBadge>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{product.name}</h3>

                <div className="mt-4 flex items-end gap-2">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    {money(product.monthly_fee, product.fee_currency)}
                  </span>
                  <span className="pb-1 text-xs font-medium text-slate-500">monthly maintenance</span>
                </div>
                <p className="mt-1 text-sm font-semibold" style={{ color: t.accent }}>
                  {money(product.upfront_fee, product.fee_currency)} upfront fee
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: t.accent }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href="#partner"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                    style={{ backgroundColor: t.accent }}
                  >
                    {t.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs leading-relaxed text-slate-400">
          Zero fees apply to upfront and monthly maintenance fees on standard programmes. Transaction,
          currency conversion, card-related, and other service fees may apply according to the
          provider’s terms.
        </p>
      </div>
    </section>
  );
}