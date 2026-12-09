'use client';

import React from 'react';
import { Language } from '@/lib/content';
import { Landmark } from 'lucide-react';

interface PaymentLogosProps {
  lang: Language;
  compact?: boolean;
}

export default function PaymentLogos({ lang, compact = false }: PaymentLogosProps) {
  const isAr = lang === 'ar';

  const cardClass = compact
    ? 'px-2.5 py-1.5 rounded-lg bg-white border border-[#DED4C5] flex items-center justify-center gap-1.5 shadow-2xs'
    : 'px-3.5 py-2 rounded-xl bg-white border border-[#DED4C5] flex items-center justify-center gap-2 shadow-2xs';

  return (
    <div className="flex flex-wrap items-center gap-2" dir="ltr">
      {/* PayPal */}
      <div className={cardClass} aria-label="PayPal">
        <span className="text-xs font-black italic tracking-tight text-slate-900">
          Pay<span className="text-[#FF5B79]">Pal</span>
        </span>
      </div>

      {/* Visa */}
      <div className={cardClass} aria-label="Visa">
        <span className="text-xs font-black italic tracking-wider text-slate-800">
          VISA
        </span>
      </div>

      {/* Mastercard (overlapping CSS circles) */}
      <div className={cardClass} aria-label="Mastercard">
        <span className="inline-flex items-center shrink-0" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#FF5B79] opacity-90" />
          <span className="w-3 h-3 rounded-full bg-[#F59E0B] -ml-1.5 opacity-85" />
        </span>
        <span className="text-[11px] font-extrabold text-slate-800">
          Mastercard
        </span>
      </div>

      {/* CIH Bank */}
      <div className={cardClass} aria-label="CIH Bank">
        <span className="w-2 h-2 rounded-full bg-[#EA580C] shrink-0" aria-hidden="true" />
        <span className="text-[11px] font-black tracking-tight text-slate-800">
          CIH <span className="text-[#EA580C]">BANK</span>
        </span>
      </div>

      {/* Attijariwafa Bank */}
      <div className={cardClass} aria-label="Attijariwafa Bank">
        <span className="w-2 h-2 rounded-xs bg-[#D97706] shrink-0" aria-hidden="true" />
        <span className="text-[11px] font-black text-[#B45309]">
          Attijariwafa
        </span>
      </div>

      {/* Bank of Africa */}
      <div className={cardClass} aria-label="Bank of Africa">
        <span className="w-2 h-2 rounded-full bg-[#0F766E] shrink-0" aria-hidden="true" />
        <span className="text-[11px] font-extrabold text-[#0F766E]">
          Bank of Africa
        </span>
      </div>

      {/* Cash Plus */}
      <div className={cardClass} aria-label="Cash Plus">
        <span className="w-2 h-2 rounded-full bg-[#15803D] shrink-0" aria-hidden="true" />
        <span className="text-[11px] font-extrabold text-[#15803D]">
          Cash Plus
        </span>
      </div>

      {/* Bank Transfer */}
      <div className={cardClass} aria-label="Bank Transfer">
        <Landmark className="w-3.5 h-3.5 text-slate-600 shrink-0" />
        <span className="text-[11px] font-bold text-slate-700">
          {isAr ? 'تحويل بنكي' : 'Bank Transfer'}
        </span>
      </div>
    </div>
  );
}
