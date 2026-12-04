import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FinancialHero from '@/components/financial/FinancialHero';
import PricingHighlights from '@/components/financial/PricingHighlights';
import SolutionCategories from '@/components/financial/SolutionCategories';
import PricingBanner from '@/components/financial/PricingBanner';
import MembershipPricing from '@/components/financial/MembershipPricing';
import CardsShowcase from '@/components/financial/CardsShowcase';
import WhiteLabelSection from '@/components/financial/WhiteLabelSection';
import PricingComparison from '@/components/financial/PricingComparison';
import FinancialFAQ from '@/components/financial/FinancialFAQ';
import PartnerSection from '@/components/financial/PartnerSection';
import { FALLBACK_PRODUCTS } from '@/lib/financialPricing';
import { ShieldCheck } from 'lucide-react';

const DESCRIPTION =
  'Taper Payer financial solutions: virtual and physical payment cards, business payment tools, institutional programmes, and white-label fintech infrastructure. No monthly or upfront fees on standard programmes.';

export default function FinancialSolutions() {
  const location = useLocation();
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);

  useEffect(() => {
    document.title = 'Cards & Financial Solutions | Taper Payer';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', DESCRIPTION);
  }, []);

  useEffect(() => {
    let active = true;
    base44.entities.FinancialProduct
      .filter({ is_active: true }, { sort: 'display_order', limit: 20 })
      .then((res) => {
        const items = Array.isArray(res) ? res : res?.items ?? [];
        if (active && items.length) setProducts(items);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!location.hash) return undefined;
    const el = document.getElementById(location.hash.slice(1));
    if (!el) return undefined;
    const timer = setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 260);
    return () => clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <FinancialHero />

      <div className="border-y border-[#3D7BB7]/15 bg-[#3D7BB7]/5">
        <div className="container mx-auto flex flex-col gap-2 px-5 py-3 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <span className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#3D7BB7]" />
            Financial programmes proposed with Amenti S.A.
          </span>
          <span className="text-slate-400">Subject to provider approval and commercial agreement</span>
        </div>
      </div>

      <PricingHighlights />
      <SolutionCategories products={products} />
      <PricingBanner />
      <MembershipPricing products={products} />
      <CardsShowcase />
      <WhiteLabelSection />
      <PricingComparison products={products} />
      <FinancialFAQ />
      <PartnerSection />
      <SiteFooter />
    </div>
  );
}