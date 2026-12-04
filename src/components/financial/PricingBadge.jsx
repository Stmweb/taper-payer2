import React from 'react';

const TONES = {
  green: 'border-[#61AF39]/35 bg-[#61AF39]/10 text-[#2F7A18]',
  blue: 'border-[#3D7BB7]/35 bg-[#3D7BB7]/10 text-[#2C5F91]',
  orange: 'border-[#F88F2B]/40 bg-[#F88F2B]/10 text-[#B2620F]',
  dark: 'border-white/25 bg-white/10 text-white',
};

export default function PricingBadge({ children, tone = 'green', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}