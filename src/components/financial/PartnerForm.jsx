import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { CheckCircle2, Loader2 } from 'lucide-react';

const SOLUTION_TYPES = [
  { value: 'personal', label: 'Personal membership' },
  { value: 'business', label: 'Business solutions' },
  { value: 'institutional', label: 'Institutional solutions' },
  { value: 'white_label', label: 'White-label fintech programme' },
  { value: 'partnership', label: 'General partnership' },
];

const VOLUMES = [
  { value: 'under_10k', label: 'Under $10,000' },
  { value: '10k_50k', label: '$10,000 – $50,000' },
  { value: '50k_250k', label: '$50,000 – $250,000' },
  { value: '250k_1m', label: '$250,000 – $1,000,000' },
  { value: 'over_1m', label: 'Over $1,000,000' },
];

const EMPTY = {
  full_name: '',
  email: '',
  phone: '',
  country: '',
  company_name: '',
  solution_type: 'personal',
  monthly_volume: '',
  message: '',
};

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#3D7BB7] focus:ring-2 focus:ring-[#3D7BB7]/15';

export default function PartnerForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('submitting');
    try {
      await base44.entities.FinancialSolutionInquiry.create({
        ...form,
        source_page: '/financial-solutions',
      });
      setStatus('done');
      setForm(EMPTY);
    } catch (err) {
      setStatus('idle');
      setError('We could not send your request. Please check your details and try again.');
    }
  };

  if (status === 'done') {
    return (
      <div className="rounded-2xl border border-[#61AF39]/30 bg-[#61AF39]/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#61AF39]" />
        <h3 className="mt-4 text-lg font-bold text-slate-900">Request received</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Thank you. Our team will review your details and contact you about the next steps,
          including eligibility and provider approval.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-5 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="mb-1.5 block text-xs font-semibold text-slate-600">Full name *</label>
          <input id="full_name" required value={form.full_name} onChange={set('full_name')} className={inputClass} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-slate-600">Email *</label>
          <input id="email" type="email" required value={form.email} onChange={set('email')} className={inputClass} placeholder="you@company.com" />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold text-slate-600">Phone</label>
          <input id="phone" value={form.phone} onChange={set('phone')} className={inputClass} placeholder="+1 000 000 0000" />
        </div>
        <div>
          <label htmlFor="country" className="mb-1.5 block text-xs font-semibold text-slate-600">Country</label>
          <input id="country" value={form.country} onChange={set('country')} className={inputClass} placeholder="Country of residence or operation" />
        </div>
        <div>
          <label htmlFor="company_name" className="mb-1.5 block text-xs font-semibold text-slate-600">Company</label>
          <input id="company_name" value={form.company_name} onChange={set('company_name')} className={inputClass} placeholder="Company or institution" />
        </div>
        <div>
          <label htmlFor="solution_type" className="mb-1.5 block text-xs font-semibold text-slate-600">Solution of interest *</label>
          <select id="solution_type" value={form.solution_type} onChange={set('solution_type')} className={inputClass}>
            {SOLUTION_TYPES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="monthly_volume" className="mb-1.5 block text-xs font-semibold text-slate-600">Estimated monthly volume</label>
          <select id="monthly_volume" value={form.monthly_volume} onChange={set('monthly_volume')} className={inputClass}>
            <option value="">Select a range</option>
            {VOLUMES.map((v) => (
              <option key={v.value} value={v.value}>{v.label}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-xs font-semibold text-slate-600">How can we help?</label>
          <textarea id="message" rows={4} value={form.message} onChange={set('message')} className={inputClass} placeholder="Tell us about your programme, corridor, or requirements." />
        </div>
      </div>

      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>}

      <p className="rounded-xl border border-[#61AF39]/30 bg-[#61AF39]/5 px-4 py-3 text-xs leading-relaxed text-slate-600">
        <span className="font-semibold text-slate-900">Standard programmes:</span> no upfront fees and
        no monthly maintenance fees. Custom programmes may require additional fees based on branding,
        customization, and integration needs.
      </p>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3D7BB7] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#3270A8] disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'submitting' ? 'Sending request' : 'Submit request'}
      </button>
      <p className="text-xs leading-relaxed text-slate-400">
        By submitting, you agree to be contacted about Taper Payer financial programmes. Approval is
        not guaranteed and is subject to provider and compliance review.
      </p>
    </form>
  );
}