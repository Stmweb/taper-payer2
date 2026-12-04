import React from 'react';
import { ShieldCheck, FileCheck2, Clock3 } from 'lucide-react';
import PartnerForm from '@/components/financial/PartnerForm';

const STEPS = [
  { icon: FileCheck2, title: 'Submit your details', text: 'Tell us which programme fits and your expected volumes.' },
  { icon: ShieldCheck, title: 'Eligibility review', text: 'Identity, business, and compliance checks with our programme partner.' },
  { icon: Clock3, title: 'Approval and onboarding', text: 'Commercial terms, account setup, and card issuance once approved.' },
];

export default function PartnerSection() {
  return (
    <section id="partner" className="scroll-mt-28 bg-white py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#3D7BB7]">
              Become a Partner
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Apply for a financial programme
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-500">
              Individuals, businesses, and institutions can register interest in card, payment, and
              white-label programmes. Every application is reviewed for eligibility before approval.
            </p>

            <div className="mt-8 space-y-6">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="flex gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#3D7BB7]/10 text-[#3D7BB7]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        Step {i + 1}
                      </p>
                      <h3 className="mt-0.5 text-sm font-semibold text-slate-900">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-500">{s.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl border border-[#61AF39]/30 bg-[#61AF39]/5 p-4">
              <p className="text-sm font-semibold text-slate-900">
                No monthly fees. No upfront fees.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Standard programmes have no upfront fees and no monthly maintenance fees. Custom
                programmes may require additional fees for branding, customization, and integration.
              </p>
              <a href="#pricing" className="mt-2 inline-block text-xs font-semibold text-[#2F7A18] underline">
                See full pricing
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 md:p-8">
            <PartnerForm />
          </div>
        </div>
      </div>
    </section>
  );
}