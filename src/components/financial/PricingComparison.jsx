import React from 'react';
import { findProduct, money } from '@/lib/financialPricing';

const TIERS = [
  { tier: 'individual', label: 'Individual' },
  { tier: 'corporate', label: 'Corporate' },
  { tier: 'institutional', label: 'Institutional' },
];

const ROWS = [
  {
    label: 'Upfront fee',
    value: (p) => money(p.upfront_fee, p.fee_currency),
  },
  {
    label: 'Monthly maintenance fee',
    value: (p) => money(p.monthly_fee, p.fee_currency),
  },
  {
    label: 'Custom programme pricing',
    value: (p) => (p.custom_pricing ? 'Available — quoted separately' : 'Not applicable'),
  },
  {
    label: 'Transaction & service fees',
    value: () => 'May apply per provider terms',
  },
];

export default function PricingComparison({ products }) {
  return (
    <section id="pricing-comparison" className="scroll-mt-28 bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#61AF39]">
            Compare Memberships
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Fees at a glance
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-500">
            Standard programmes are free of upfront and monthly maintenance fees across all
            membership types.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0B2545] text-white">
                <th className="px-5 py-4 text-xs font-bold uppercase tracking-[0.14em]">Fee</th>
                {TIERS.map((t) => (
                  <th key={t.tier} className="px-5 py-4 text-xs font-bold uppercase tracking-[0.14em]">
                    {t.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.label} className={i % 2 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-5 py-4 font-semibold text-slate-900">{row.label}</td>
                  {TIERS.map((t) => {
                    const product = findProduct(products, t.tier);
                    return (
                      <td key={t.tier} className="px-5 py-4 text-slate-600">
                        {product ? row.value(product) : '—'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-400">
          Pricing shown applies to standard Amenti programmes and is subject to provider approval and
          commercial agreement. Custom programmes may require additional fees for branding,
          customization, and technical integration.
        </p>
      </div>
    </section>
  );
}