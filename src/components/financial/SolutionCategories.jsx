import React from 'react';
import { UserRound, Building2, Landmark, Check } from 'lucide-react';
import PricingBadge from '@/components/financial/PricingBadge';
import { findProduct, money } from '@/lib/financialPricing';

const CATEGORIES = [
  {
    id: 'personal',
    tier: 'individual',
    icon: UserRound,
    accent: '#3D7BB7',
    tag: 'Individual Membership',
    headline: 'Your Money. Your World.',
    description:
      'Designed for individuals, families, international professionals, and travellers who want modern payment tools that work across borders.',
    features: [
      'Virtual payment cards',
      'Physical payment cards',
      'International spending',
      'Cross-border transfers',
      'Family member cards',
      'Real-time spend controls',
    ],
    cta: 'Get Started',
  },
  {
    id: 'business',
    tier: 'corporate',
    icon: Building2,
    accent: '#61AF39',
    tag: 'Business Solutions',
    headline: 'Pay Your Team. Pay Your Suppliers.',
    description:
      'Built for small and medium businesses, exporters, contractors, and distributed teams that move money across markets every week.',
    features: [
      'Corporate payment cards',
      'Team spend controls',
      'Vendor and supplier payments',
      'Contractor and payroll payouts',
      'Expense tracking and reporting',
      'Multi-user account access',
    ],
    cta: 'Get Started',
  },
  {
    id: 'institutional',
    tier: 'institutional',
    icon: Landmark,
    accent: '#F88F2B',
    tag: 'Institutional Solutions',
    headline: 'Infrastructure for Institutions.',
    description:
      'For banks, money transfer operators, telecoms, and fintechs that need card issuing, payment rails, and programme management under one roof.',
    features: [
      'Card issuing programmes',
      'Remittance and payout rails',
      'White-label wallets',
      'API and webhook access',
      'Compliance and monitoring tooling',
      'Dedicated programme management',
    ],
    cta: 'Request a Custom Quote',
  },
];

export default function SolutionCategories({ products = [] }) {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#3D7BB7]">
            Financial Solutions
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Three ways to pay, hold, and move money
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            Personal memberships, business payment tools, and institutional programmes delivered
            through Taper Payer and our financial programme partners.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CATEGORIES.map((c) => {
            const Icon = c.icon;
            const product = findProduct(products, c.tier);
            const pricingLabel =
              c.tier === 'institutional'
                ? 'Custom programmes available'
                : `${money(product?.upfront_fee, product?.fee_currency)} upfront · ${money(
                    product?.monthly_fee,
                    product?.fee_currency
                  )} monthly`;
            return (
              <article
                key={c.id}
                id={c.id}
                className="group flex scroll-mt-28 flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:p-8"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${c.accent}14`, color: c.accent }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: c.accent }}>
                  {c.tag}
                </p>
                <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900">{c.headline}</h3>

                <div className="mt-3">
                  <PricingBadge tone={c.tier === 'institutional' ? 'orange' : 'green'}>
                    {pricingLabel}
                  </PricingBadge>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">{c.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {c.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0" style={{ color: c.accent }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#partner"
                  className="mt-6 inline-flex items-center justify-center rounded-xl border px-4 py-3 text-sm font-semibold transition hover:text-white"
                  style={{ borderColor: c.accent, color: c.accent }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = c.accent)}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  {c.cta}
                </a>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          Zero fees apply to upfront and monthly maintenance fees on standard programmes. All
          programmes are subject to provider approval, identity verification, and commercial
          agreement.
        </p>
      </div>
    </section>
  );
}