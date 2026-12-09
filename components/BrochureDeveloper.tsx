'use client';

import React from 'react';
import { CourseBrochureData, Language, SiteDictionary } from '@/lib/content';
import {
  MessageCircle,
  UserPlus,
  Check,
  Globe,
} from 'lucide-react';
import PaymentLogos from './PaymentLogos';

interface BrochureDeveloperProps {
  course: CourseBrochureData;
  lang: Language;
  dict: SiteDictionary;
  onOpenRegister: () => void;
}

export default function BrochureDeveloper({
  course,
  lang,
  dict,
  onOpenRegister,
}: BrochureDeveloperProps) {
  const isAr = lang === 'ar';

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* SECTION 1: UNIFIED COURSE HEADER & BRIEFLY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-[#E8DFD3] shadow-2xs space-y-8">
        
        {/* Course Header */}
        <div className="pb-6 border-b border-[#E8DFD3]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5B79] text-white text-[11px] font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                {course.topBadge}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5E9] border border-[#C8E6C9] text-[#1B5E20] text-[11px] font-bold">
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>{isAr ? 'المكان: عن بُعد' : 'Place: Remote'}</span>
              </span>
            </div>

            <button
              onClick={onOpenRegister}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#FF5B79] hover:bg-[#F43F5E] text-white rounded-xl transition-colors font-bold text-xs sm:text-sm shadow-2xs cursor-pointer w-full sm:w-auto min-h-[42px]"
            >
              <UserPlus className="w-4 h-4 shrink-0" />
              <span>{dict.cta.signUpCourse}</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-slate-900">
            {course.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-700 font-semibold">
            {course.subtitle}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
            {course.tagline}
          </p>

          {/* Topics Chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {course.topics?.map((topic, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-[#FAF5EE] border border-[#E3D9CC] text-slate-800 text-xs font-semibold"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* 1. Briefly */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-6 h-6 rounded-full bg-[#FF5B79] text-white text-xs font-bold flex items-center justify-center shrink-0">
              1
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900">
              {course.brieflyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">⏳</span>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#1B5E20]">
                  {course.atAGlance.duration}
                </span>
                <span className="text-xs text-[#2E7D32]">
                  {course.atAGlance.durationSub}
                </span>
              </div>
            </div>

            <div className="bg-[#EDE7F6] border border-[#D1C4E9] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">📅</span>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#4A148C]">
                  {course.atAGlance.sessions}
                </span>
                <span className="text-xs text-[#5E35B1]">
                  {course.atAGlance.sessionsSub}
                </span>
              </div>
            </div>

            <div className="bg-[#FFF9C4] border border-[#FFF59D] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">🛠️</span>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#F57F17]">
                  {course.atAGlance.practice}
                </span>
                <span className="text-xs text-[#F57F17]">
                  {course.atAGlance.practiceSub}
                </span>
              </div>
            </div>

            <div className="bg-[#FCE4EC] border border-[#F8BBD0] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">👥</span>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#880E4F]">
                  {course.atAGlance.pricing}
                </span>
                <span className="text-xs text-[#AD1457]">
                  {course.atAGlance.pricingSub}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: COURSE PROGRAMME (2-Column Grid for Scannability) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-[#E8DFD3] shadow-2xs">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-6 h-6 rounded-full bg-[#FF5B79] text-white text-xs font-bold flex items-center justify-center shrink-0">
            2
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900">
            {course.programme.title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 mb-6">
          {course.programme.subtitle}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {course.programme.modules.map((mod) => {
            const getCardStyle = (color: string) => {
              switch (color) {
                case 'green':
                  return 'bg-[#E8F5E9] border-[#C8E6C9] text-[#1B5E20]';
                case 'purple':
                  return 'bg-[#EDE7F6] border-[#D1C4E9] text-[#4A148C]';
                case 'yellow':
                  return 'bg-[#FFF9C4] border-[#FFF59D] text-[#F57F17]';
                case 'pink':
                  return 'bg-[#FCE4EC] border-[#F8BBD0] text-[#880E4F]';
                default:
                  return 'bg-[#F0EAE1] border-[#DED4C5] text-slate-800';
              }
            };

            const getModuleEmoji = (iconType: string) => {
              switch (iconType) {
                case 'snake':
                  return '🐍';
                case 'barchart':
                  return '📊';
                case 'linechart':
                  return '📈';
                case 'robot':
                  return '🤖';
                case 'brain':
                  return '🧠';
                case 'sparkles':
                  return '✨';
                default:
                  return '✨';
              }
            };

            return (
              <div
                key={mod.id}
                className={`p-5 rounded-2xl border flex items-start gap-4 transition-transform hover:-translate-y-0.5 ${getCardStyle(mod.pastelColor)}`}
              >
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl shrink-0 shadow-2xs">
                  {getModuleEmoji(mod.iconType)}
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider block opacity-80 mb-0.5">
                    {mod.badge}
                  </span>
                  <h3 className="text-sm sm:text-base font-black text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: FORMAT, INCLUDED & WHO IS IT FOR (Balanced 2-Column Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Training format & what's included */}
        {course.howItWorks && (
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-6 h-6 rounded-full bg-[#FF5B79] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  {course.howItWorks.title}
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                {course.howItWorks.text}
              </p>

              {/* Practical info compact grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                {course.howItWorks.practicalInfo.map((item, idx) => {
                  const getIconEmoji = (icon: string) => {
                    switch (icon) {
                      case 'duration':
                        return '⏳';
                      case 'sessions':
                        return '📅';
                      case 'format':
                        return '💻';
                      case 'platform':
                        return '📱';
                      case 'practice':
                        return '🛠️';
                      case 'level':
                        return '🎯';
                      default:
                        return '📌';
                    }
                  };

                  return (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFD3] flex items-start gap-2.5"
                    >
                      <span className="text-base shrink-0">{getIconEmoji(item.icon)}</span>
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          {item.label}
                        </span>
                        <span className="text-xs font-bold text-slate-900">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Included highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#E8DFD3]">
              <div className="bg-[#EDE7F6] border border-[#D1C4E9] rounded-xl p-3.5">
                <span className="text-lg mb-0.5 block">🎬</span>
                <span className="text-xs sm:text-sm font-black text-slate-900 block">
                  {course.howItWorks.recordedSessions.title}
                </span>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                  {course.howItWorks.recordedSessions.desc}
                </p>
              </div>

              <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-xl p-3.5">
                <span className="text-lg mb-0.5 block">👥</span>
                <span className="text-xs sm:text-sm font-black text-slate-900 block">
                  {course.howItWorks.theGroup.title}
                </span>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                  {course.howItWorks.theGroup.desc}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Right: Who is it for? */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-6 rounded-full bg-[#FF5B79] text-white text-xs font-bold flex items-center justify-center shrink-0">
                4
              </span>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                {course.whoIsItFor.title}
              </h2>
            </div>

            <div className="space-y-2.5 mb-6">
              <div className="px-4 py-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] text-xs sm:text-sm font-bold text-slate-800">
                💡 {course.whoIsItFor.audiences[0]}
              </div>
              <div className="px-4 py-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] text-xs sm:text-sm font-bold text-slate-800">
                🎓 {course.whoIsItFor.audiences[1]}
              </div>
              <div className="px-4 py-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3] text-xs sm:text-sm font-bold text-slate-800">
                🔄 {course.whoIsItFor.audiences[2]}
              </div>
            </div>
          </div>

          <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-2xl p-4 space-y-2">
            <span className="text-[10px] font-bold text-[#1B5E20] uppercase tracking-wider block">
              {course.whoIsItFor.openToEveryone.title}
            </span>
            <div className="flex items-center gap-2 bg-white/85 px-3 py-2 rounded-xl border border-[#C8E6C9]/60 text-xs font-bold text-[#1B5E20]">
              <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>{course.whoIsItFor.openToEveryone.item1}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/85 px-3 py-2 rounded-xl border border-[#C8E6C9]/60 text-xs font-bold text-[#1B5E20]">
              <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>{course.whoIsItFor.openToEveryone.item2}</span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 5: OPTIONS & PAYMENT */}
      {course.pricingAndRegistration && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-[#E8DFD3] shadow-2xs">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-6 h-6 rounded-full bg-[#FF5B79] text-white text-xs font-bold flex items-center justify-center shrink-0">
              5
            </span>
            <h2 className="text-lg sm:text-2xl font-black text-slate-900">
              {course.pricingAndRegistration.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
            {/* Individual (€99) or Group (€50) plan card */}
            <div className="md:col-span-5 bg-[#FCE4EC] border-2 border-[#F8BBD0] text-[#880E4F] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-[#AD1457] block mb-2">
                  {course.pricingAndRegistration.pricingSub}
                </span>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-white/90 border border-[#F8BBD0] rounded-xl px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {dict.modal.planIndividual}
                    </span>
                    <span dir="ltr" className="text-sm sm:text-base font-black text-[#FF5B79]">
                      €99
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-white/90 border border-[#F8BBD0] rounded-xl px-3.5 py-2.5">
                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                      {dict.modal.planGroup}
                    </span>
                    <span dir="ltr" className="text-sm sm:text-base font-black text-[#5E35B1]">
                      €50
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Supported Payment Companies Logos */}
            <div className="md:col-span-7 bg-[#FAF7F2] border border-[#E8DFD3] rounded-2xl p-6">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                {course.pricingAndRegistration.howToPayTitle}
              </span>
              <p className="text-xs sm:text-sm text-slate-600 mb-4">
                {course.pricingAndRegistration.howToPayText}
              </p>
              <PaymentLogos lang={lang} />
            </div>
          </div>

          {/* Light Pastel CTA Banner */}
          <div className="bg-[#FCE4EC]/70 border-2 border-[#F8BBD0] text-slate-900 rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left rtl:md:text-right">
              <span className="text-base sm:text-lg font-black block text-slate-900">
                {dict.cta.readyToStart}
              </span>
              <span className="text-xs sm:text-sm text-[#880E4F] font-semibold">
                {dict.cta.questionPrompt}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full md:w-auto">
              <button
                onClick={onOpenRegister}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FF5B79] hover:bg-[#F43F5E] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-2xs transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
              >
                <UserPlus className="w-4 h-4" />
                <span>{dict.cta.signUpCourse}</span>
              </button>

              <a
                href="https://wa.me/212601792116"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-3 rounded-xl bg-white border border-[#F8BBD0] hover:border-[#FF5B79] text-[#880E4F] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-2xs transition-colors whitespace-nowrap min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4 text-[#FF5B79]" />
                <span dir="ltr" className="inline-block">06 01 79 21 16</span>
              </a>
            </div>
          </div>
        </div>
      )}

    </article>
  );
}
