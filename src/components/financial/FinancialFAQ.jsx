import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Is there a monthly maintenance fee?',
    a: 'No. Standard programmes have no monthly maintenance fees.',
  },
  {
    q: 'Are there any upfront fees?',
    a: 'No. Standard programmes do not require upfront fees.',
  },
  {
    q: 'Are custom programmes free?',
    a: 'Custom programmes may involve additional fees depending on your specific requirements, branding, customization, and technical integration needs.',
  },
  {
    q: 'Are there transaction or other service fees?',
    a: 'Applicable transaction, currency conversion, card-related, or other service fees may apply according to the provider’s terms.',
  },
];

export default function FinancialFAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="pricing-faq" className="scroll-mt-28 bg-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#3D7BB7]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Pricing questions, answered
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-slate-50 md:px-6"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-semibold text-slate-900 md:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 flex-shrink-0 text-[#3D7BB7] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 text-sm leading-relaxed text-slate-500 md:px-6">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}