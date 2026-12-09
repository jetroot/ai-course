'use client';

import React, { useState, useEffect } from 'react';
import { CourseBrochureData, Language, SiteDictionary } from '@/lib/content';
import { X, MessageCircle, CreditCard, Users, User, ExternalLink } from 'lucide-react';
import PaymentLogos from './PaymentLogos';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  dict: SiteDictionary;
  courses: Record<'ai-developer' | 'ai-tools', CourseBrochureData>;
  initialCourseId?: 'ai-developer' | 'ai-tools';
}

const PAYPAL_DEVELOPER_INDIVIDUAL_URL =
  process.env.NEXT_PUBLIC_PAYPAL_DEVELOPER_INDIVIDUAL_URL ||
  'https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-8B50762466522201RNMMXWHY';
const PAYPAL_DEVELOPER_GROUP_URL =
  process.env.NEXT_PUBLIC_PAYPAL_DEVELOPER_GROUP_URL ||
  'https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-55875316P40757831NMMX3SI';
const PAYPAL_TOOLS_URL =
  process.env.NEXT_PUBLIC_PAYPAL_TOOLS_URL ||
  'https://www.paypal.com/ncp/payment/27675WJRHKVXC';

export default function RegistrationModal({
  isOpen,
  onClose,
  lang,
  dict,
  courses,
  initialCourseId = 'ai-developer',
}: RegistrationModalProps) {
  const isAr = lang === 'ar';
  const [selectedCourse, setSelectedCourse] = useState<'ai-developer' | 'ai-tools'>(initialCourseId);

  // Disable background scrolling when popup card is visible
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    const prevTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.touchAction = prevTouchAction;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isDeveloperCourse = selectedCourse === 'ai-developer';
  const courseTitle = courses[selectedCourse]?.title || selectedCourse;

  const whatsappMessage = isAr
    ? `السلام عليكم، أود الدفع والتسجيل في دورة (${courseTitle}) عبر وسيلة دفع أخرى غير باي بال.`
    : `Hello! I want to pay and sign up for the (${courseTitle}) course using my preferred payment method.`;

  const whatsappHref = `https://wa.me/212601792116?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-2xs flex items-center justify-center p-3 sm:p-4 overflow-hidden"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative bg-[#FAF7F2] rounded-3xl max-w-md w-full max-h-[88dvh] overflow-y-auto overscroll-contain border border-[#E8DFD3] shadow-2xl p-5 sm:p-8 text-left rtl:text-right"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 float-right rtl:float-left z-10 p-2 rounded-full bg-[#FAF7F2]/90 text-slate-500 hover:text-slate-900 hover:bg-[#EAE2D6] transition-colors cursor-pointer"
          aria-label={dict.modal.cancel}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5 pr-8 rtl:pr-0 rtl:pl-8">
          <div className="w-10 h-10 rounded-xl bg-[#FF5B79] text-white flex items-center justify-center mb-3 shadow-xs">
            <CreditCard className="w-5 h-5" />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            {dict.modal.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            {dict.modal.subtitle}
          </p>
        </div>

        <div className="space-y-5">
          {/* Course Choice */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              {dict.modal.selectCourse}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedCourse('ai-developer')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer min-h-[42px] ${
                  selectedCourse === 'ai-developer'
                    ? 'bg-white border-[#FF5B79] text-[#FF5B79] ring-2 ring-[#FF5B79]/20 shadow-2xs'
                    : 'bg-[#F2EAE0] border-[#DED4C5] text-slate-700 hover:bg-white'
                }`}
              >
                {dict.nav.courseDeveloper}
              </button>

              <button
                type="button"
                onClick={() => setSelectedCourse('ai-tools')}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer min-h-[42px] ${
                  selectedCourse === 'ai-tools'
                    ? 'bg-white border-[#FF5B79] text-[#FF5B79] ring-2 ring-[#FF5B79]/20 shadow-2xs'
                    : 'bg-[#F2EAE0] border-[#DED4C5] text-slate-700 hover:bg-white'
                }`}
              >
                {dict.nav.courseTools}
              </button>
            </div>
          </div>

          {/* PayPal Plan Buttons */}
          {isDeveloperCourse ? (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-1.5 mb-2">
                <span className="text-xs font-bold text-slate-700">
                  {dict.modal.plan}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {dict.modal.planHint}
                </span>
              </div>

              <div className="space-y-2.5">
                {/* Individual PayPal Plan Button (€99) */}
                <a
                  href={PAYPAL_DEVELOPER_INDIVIDUAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-[#FCE4EC]/50 border-2 border-[#F8BBD0] hover:border-[#FF5B79] text-slate-900 font-bold text-xs sm:text-sm flex items-center justify-between gap-3 shadow-2xs transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#FCE4EC] text-[#880E4F] flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </span>
                    <span>{dict.modal.payIndividual}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span dir="ltr" className="px-2.5 py-0.5 rounded-full bg-[#FCE4EC] text-[#880E4F] text-xs font-black">
                      €99
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#FF5B79]" />
                  </span>
                </a>

                {/* In Group PayPal Plan Button (€50) */}
                <a
                  href={PAYPAL_DEVELOPER_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-[#EDE7F6]/60 border-2 border-[#D1C4E9] hover:border-[#5E35B1] text-slate-900 font-bold text-xs sm:text-sm flex items-center justify-between gap-3 shadow-2xs transition-all"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#EDE7F6] text-[#4A148C] flex items-center justify-center shrink-0">
                      <Users className="w-4 h-4" />
                    </span>
                    <span>{dict.modal.payGroup}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span dir="ltr" className="px-2.5 py-0.5 rounded-full bg-[#EDE7F6] text-[#4A148C] text-xs font-black">
                      €50
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#5E35B1]" />
                  </span>
                </a>
              </div>
            </div>
          ) : (
            <div>
              <a
                href={PAYPAL_TOOLS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-xl bg-[#FF5B79] hover:bg-[#F43F5E] text-white font-bold text-xs sm:text-sm flex items-center justify-between gap-3 shadow-xs transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <CreditCard className="w-4 h-4 shrink-0" />
                  <span>{dict.modal.payTools}</span>
                </span>
                <span className="flex items-center gap-2 shrink-0">
                  <span dir="ltr" className="px-2.5 py-0.5 rounded-full bg-white text-[#FF5B79] text-xs font-black">
                    €50
                  </span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </span>
              </a>
            </div>
          )}

          {/* Divider */}
          <div className="relative flex items-center py-0.5">
            <div className="grow border-t border-[#E8DFD3]" />
            <span className="px-3 text-[11px] font-semibold text-slate-500 shrink-0">
              {dict.modal.orContactWhatsApp}
            </span>
            <div className="grow border-t border-[#E8DFD3]" />
          </div>

          {/* Payment Company Logos + WhatsApp Contact Card */}
          <div className="bg-[#E8F5E9]/80 border border-[#C8E6C9] rounded-2xl p-4 space-y-3">
            <div>
              <span className="block text-xs sm:text-sm font-black text-[#1B5E20]">
                {dict.modal.otherPaymentsTitle}
              </span>
              <p className="mt-1 text-[11px] sm:text-xs text-[#2E7D32] leading-relaxed font-medium">
                {dict.modal.otherPaymentsDesc}
              </p>
            </div>

            <PaymentLogos lang={lang} compact />

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-white bg-[#2E7D32] hover:bg-[#1B5E20] rounded-xl shadow-2xs transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>
                {dict.modal.contactWhatsApp}:{' '}
                <span dir="ltr" className="inline-block">06 01 79 21 16</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
