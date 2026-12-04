export const FALLBACK_PRODUCTS = [
  {
    tier: 'individual',
    name: 'Individual Membership',
    upfront_fee: 0,
    monthly_fee: 0,
    fee_currency: 'USD',
    custom_pricing: false,
    custom_quote_enabled: false,
    custom_pricing_note: '',
    additional_fees:
      'Applicable transaction, currency conversion, card, and other service fees may apply under the provider’s terms.',
    pricing_disclosures:
      'Standard programme. No upfront fees and no monthly maintenance fees.',
    display_order: 1,
  },
  {
    tier: 'corporate',
    name: 'Corporate Membership',
    upfront_fee: 0,
    monthly_fee: 0,
    fee_currency: 'USD',
    custom_pricing: true,
    custom_quote_enabled: true,
    custom_pricing_note:
      'Custom programmes may require additional fees based on business, branding, and integration requirements.',
    additional_fees:
      'Applicable transaction, currency conversion, card, and other service fees may apply under the provider’s terms.',
    pricing_disclosures:
      'Standard programme. No upfront fees and no monthly maintenance fees.',
    display_order: 2,
  },
  {
    tier: 'institutional',
    name: 'Institutional Membership',
    upfront_fee: 0,
    monthly_fee: 0,
    fee_currency: 'USD',
    custom_pricing: true,
    custom_quote_enabled: true,
    custom_pricing_note:
      'Custom programmes may require additional fees based on business, branding, and integration requirements.',
    additional_fees:
      'Applicable transaction, currency conversion, card, and other service fees may apply under the provider’s terms.',
    pricing_disclosures:
      'Standard programme. No upfront or monthly maintenance fees. Custom programmes are quoted separately.',
    display_order: 3,
  },
];

export function money(value, currency = 'USD') {
  const amount = Number(value ?? 0);
  if (!amount) return '$0';
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (e) {
    return `$${amount}`;
  }
}

export function findProduct(products, tier) {
  return products.find((p) => p.tier === tier) || FALLBACK_PRODUCTS.find((p) => p.tier === tier);
}

export function feeBullets(product) {
  if (!product) return [];
  const upfront = Number(product.upfront_fee ?? 0);
  const monthly = Number(product.monthly_fee ?? 0);
  const currency = product.fee_currency || 'USD';
  const bullets = [];

  if (product.tier === 'institutional') {
    if (!upfront && !monthly) {
      bullets.push('No upfront or monthly fees for standard programmes');
    } else {
      bullets.push(
        upfront
          ? `${money(upfront, currency)} upfront fee for standard programmes`
          : 'No upfront fees for standard programmes'
      );
      bullets.push(
        monthly
          ? `${money(monthly, currency)} monthly maintenance fee for standard programmes`
          : 'No monthly maintenance fees for standard programmes'
      );
    }
  } else {
    const suffix = product.tier === 'corporate' ? ' for standard programmes' : '';
    bullets.push(
      upfront ? `${money(upfront, currency)} upfront fee${suffix}` : `No upfront fees${suffix}`
    );
    bullets.push(
      monthly
        ? `${money(monthly, currency)} monthly maintenance fee${suffix}`
        : `No monthly maintenance fees${suffix}`
    );
  }

  if (product.custom_pricing) {
    bullets.push(
      product.custom_pricing_note || 'Custom programmes may require additional fees'
    );
  }

  return bullets;
}