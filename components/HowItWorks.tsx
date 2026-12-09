'use client';

import React from 'react';
import { SiteDictionary } from '@/lib/content';
import { Layers, CreditCard, CheckCircle2, MessageCircle } from 'lucide-react';

interface HowItWorksProps {
  dict: SiteDictionary;
}

export default function HowItWorks({ dict }: HowItWorksProps) {

  const stepStyles = [
    {
      bg: 'bg-[#EDE7F6] border-[#D1C4E9]',
      badge: 'bg-[#5E35B1] text-white',
      iconColor: 'text-[#4A148C]',
      Icon: Layers,
    },
    {
      bg: 'bg-[#FCE4EC] border-[#F8BBD0]',
      badge: 'bg-[#FF5B79] text-white',
      iconColor: 'text-[#880E4F]',
      Icon: CreditCard,
    },
    {
      bg: 'bg-[#FFF9C4] border-[#FFF59D]',
      badge: 'bg-[#F57F17] text-white',
      iconColor: 'text-[#F57F17]',
      Icon: CheckCircle2,
    },
    {
      bg: 'bg-[#E8F5E9] border-[#C8E6C9]',
      badge: 'bg-[#2E7D32] text-white',
      iconColor: 'text-[#1B5E20]',
      Icon: MessageCircle,
    },
  ];

  return (
    <section className="py-10 sm:py-14 bg-white border-b border-[#E8DFD3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#FF5B79] block mb-1.5">
            {dict.howItWorksSection.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            {dict.howItWorksSection.title}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 font-medium">
            {dict.howItWorksSection.subtitle}
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {dict.howItWorksSection.steps.map((step, idx) => {
            const style = stepStyles[idx % stepStyles.length];
            const StepIcon = style.Icon;
            const isWhatsAppStep = idx === 3;

            return (
              <div
                key={step.number}
                className={`p-5 rounded-2xl border flex flex-col justify-between shadow-2xs ${style.bg}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${style.badge}`}
                    >
                      {step.number}
                    </span>
                    <StepIcon className={`w-5 h-5 shrink-0 ${style.iconColor}`} />
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-slate-900 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {step.desc.includes('06 01 79 21 16')
                      ? step.desc.split('06 01 79 21 16').map((part, i, arr) => (
                          <React.Fragment key={i}>
                            {part}
                            {i < arr.length - 1 && (
                              <span dir="ltr" className="inline-block font-bold">
                                06 01 79 21 16
                              </span>
                            )}
                          </React.Fragment>
                        ))
                      : step.desc}
                  </p>
                </div>

                {isWhatsAppStep && (
                  <a
                    href="https://wa.me/212601792116"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#C8E6C9] hover:border-[#2E7D32] text-[#1B5E20] text-xs font-black transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span dir="ltr" className="inline-block">06 01 79 21 16</span>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
