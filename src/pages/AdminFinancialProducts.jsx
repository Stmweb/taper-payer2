import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, Plus, RefreshCw, Save, Trash2, DollarSign } from 'lucide-react';

const TIERS = [
  { value: 'individual', label: 'Individual' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'institutional', label: 'Institutional' },
  { value: 'white_label', label: 'White-label programme' },
];

const EMPTY = {
  name: '',
  tier: 'individual',
  upfront_fee: 0,
  monthly_fee: 0,
  fee_currency: 'USD',
  custom_pricing: false,
  custom_pricing_note: '',
  additional_fees:
    'Applicable transaction, currency conversion, card, and other service fees may apply under the provider’s terms.',
  pricing_disclosures: 'Standard programme. No upfront fees and no monthly maintenance fees.',
  custom_quote_enabled: true,
  is_active: true,
  display_order: 0,
};

const field =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-[#3D7BB7] focus:ring-2 focus:ring-[#3D7BB7]/15';
const label = 'mb-1 block text-xs font-semibold text-slate-600';

export default function AdminFinancialProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    const res = await base44.entities.FinancialProduct.filter({}, { sort: 'display_order', limit: 50 });
    setProducts(Array.isArray(res) ? res : res?.items ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      name: form.name,
      tier: form.tier,
      fee_currency: form.fee_currency || 'USD',
      upfront_fee: Number(form.upfront_fee) || 0,
      monthly_fee: Number(form.monthly_fee) || 0,
      display_order: Number(form.display_order) || 0,
      custom_pricing: !!form.custom_pricing,
      custom_pricing_note: form.custom_pricing_note,
      additional_fees: form.additional_fees,
      pricing_disclosures: form.pricing_disclosures,
      custom_quote_enabled: !!form.custom_quote_enabled,
      is_active: form.is_active !== false,
    };
    if (form.id) {
      await base44.entities.FinancialProduct.update(form.id, payload);
    } else {
      await base44.entities.FinancialProduct.create(payload);
    }
    setSaving(false);
    setForm(null);
    await load();
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    await base44.entities.FinancialProduct.delete(product.id);
    if (form?.id === product.id) setForm(null);
    await load();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="text-slate-500 hover:text-slate-700">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <img
            src="https://media.base44.com/images/public/695c31d62d68bbb4ef8cc5b3/4b81ac0a6_TPGT.png"
            alt="Taper Payer"
            className="h-10 w-auto"
          />
          <div>
            <h1 className="text-xl font-bold text-slate-900">Financial Solutions Products</h1>
            <p className="text-xs text-slate-500">
              {products.length} programme{products.length !== 1 ? 's' : ''} configured
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={load}
            className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600 hover:bg-slate-200"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
          <button
            onClick={() => setForm({ ...EMPTY })}
            className="flex items-center gap-2 rounded-lg bg-[#3D7BB7] px-3 py-2 text-sm font-semibold text-white hover:bg-[#3270A8]"
          >
            <Plus className="h-4 w-4" /> New product
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 p-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="rounded-xl border border-[#61AF39]/30 bg-[#61AF39]/5 px-4 py-3 text-xs leading-relaxed text-slate-600">
            Standard programme upfront and monthly maintenance fees are set to $0. Zero fees apply
            only to those two items — transaction, FX, and card fees may still apply.
          </div>

          {loading && <p className="text-sm text-slate-500">Loading programmes…</p>}
          {!loading && products.length === 0 && (
            <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-500">
              No programmes yet. Create one to show pricing on the website.
            </p>
          )}

          {products.map((p) => (
            <div
              key={p.id}
              className={`rounded-xl border bg-white p-4 shadow-sm ${
                form?.id === p.id ? 'border-[#3D7BB7]' : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{p.name}</p>
                  <p className="text-xs uppercase tracking-wide text-slate-400">
                    {p.tier?.replace('_', ' ')}
                    {p.is_active === false && ' · hidden'}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setForm({ ...EMPTY, ...p })}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p)}
                    className="rounded-lg border border-red-200 px-2 py-1.5 text-red-600 hover:bg-red-50"
                    aria-label={`Delete ${p.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                  <DollarSign className="h-3 w-3" /> Upfront ${Number(p.upfront_fee || 0).toFixed(2)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                  <DollarSign className="h-3 w-3" /> Monthly ${Number(p.monthly_fee || 0).toFixed(2)}
                </span>
                {p.custom_pricing && (
                  <span className="rounded-full bg-[#F88F2B]/10 px-2.5 py-1 font-semibold text-[#B2620F]">
                    Custom pricing
                  </span>
                )}
                {p.custom_quote_enabled && (
                  <span className="rounded-full bg-[#3D7BB7]/10 px-2.5 py-1 font-semibold text-[#2C5F91]">
                    Quotes on
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div>
          {!form ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
              Select a programme to edit its fees, disclosures, and quote settings.
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <label className={label}>Programme name</label>
                <input required value={form.name} onChange={set('name')} className={field} placeholder="Individual Membership" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={label}>Tier</label>
                  <select value={form.tier} onChange={set('tier')} className={field}>
                    {TIERS.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label}>Currency</label>
                  <input value={form.fee_currency} onChange={set('fee_currency')} className={field} placeholder="USD" />
                </div>
                <div>
                  <label className={label}>Upfront fee</label>
                  <input type="number" min="0" step="0.01" value={form.upfront_fee} onChange={set('upfront_fee')} className={field} />
                </div>
                <div>
                  <label className={label}>Monthly maintenance fee</label>
                  <input type="number" min="0" step="0.01" value={form.monthly_fee} onChange={set('monthly_fee')} className={field} />
                </div>
                <div>
                  <label className={label}>Display order</label>
                  <input type="number" value={form.display_order} onChange={set('display_order')} className={field} />
                </div>
              </div>

              <div>
                <label className={label}>Custom programme pricing note</label>
                <textarea rows={2} value={form.custom_pricing_note} onChange={set('custom_pricing_note')} className={field} placeholder="Custom programmes may require additional fees…" />
              </div>

              <div>
                <label className={label}>Additional service fees</label>
                <textarea rows={2} value={form.additional_fees} onChange={set('additional_fees')} className={field} />
              </div>

              <div>
                <label className={label}>Pricing disclosures</label>
                <textarea rows={2} value={form.pricing_disclosures} onChange={set('pricing_disclosures')} className={field} />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <input type="checkbox" checked={!!form.custom_pricing} onChange={set('custom_pricing')} className="h-4 w-4" />
                  Custom pricing
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <input type="checkbox" checked={!!form.custom_quote_enabled} onChange={set('custom_quote_enabled')} className="h-4 w-4" />
                  Custom quotes
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                  <input type="checkbox" checked={form.is_active !== false} onChange={set('is_active')} className="h-4 w-4" />
                  Visible on site
                </label>
              </div>

              <div className="flex gap-2 border-t border-slate-100 pt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-lg bg-[#3D7BB7] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3270A8] disabled:opacity-60"
                >
                  <Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save programme'}
                </button>
                <button
                  type="button"
                  onClick={() => setForm(null)}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}