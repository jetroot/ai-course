'use client';

import React from 'react';
import { CourseBrochureData, Language, SiteDictionary } from '@/lib/content';
import {
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  Check,
  Clock,
  Layers,
  Globe,
  UserPlus,
  Users,
  CreditCard,
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  dict: SiteDictionary;
  courses: Record<'ai-developer' | 'ai-tools', CourseBrochureData>;
  activeCourse: 'ai-developer' | 'ai-tools';
  onSelectCourse: (course: 'ai-developer' | 'ai-tools') => void;
  onOpenRegister: (course?: 'ai-developer' | 'ai-tools') => void;
}

export default function Hero({
  lang,
  dict,
  activeCourse,
  onSelectCourse,
  onOpenRegister,
}: HeroProps) {
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const scrollToDetails = (courseId: 'ai-developer' | 'ai-tools') => {
    onSelectCourse(courseId);
    const element = document.getElementById('course-details-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-10 sm:pt-12 sm:pb-14 bg-gradient-to-b from-[#F7F2E9] via-[#FAF7F2] to-[#FAF7F2] border-b border-[#E8DFD3]">
      
      {/* Subtle light ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-80 bg-gradient-to-r from-[#FCE4EC]/40 via-[#FFF9C4]/30 to-[#E8F5E9]/40 blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Kicker */}
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#DED4C5] text-[11px] sm:text-xs font-bold text-slate-800 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#FF5B79] animate-pulse shrink-0" />
            <span>{dict.hero.badge}</span>
          </span>
        </div>

        {/* Catchy Headline & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.15] text-balance">
            {dict.hero.title}{' '}
            <span className="text-[#FF5B79]">
              {dict.hero.titleHighlight}
            </span>
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-slate-700 font-medium leading-relaxed max-w-2xl mx-auto text-balance">
            {dict.hero.subtitle}
          </p>

          {/* Open to everyone notice badge */}
          <div className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8F5E9] border border-[#C8E6C9] text-[11px] sm:text-xs font-bold text-[#1B5E20]">
            <Check className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
            <span>{dict.hero.openToEveryone}</span>
          </div>

          {/* Action CTAs */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onOpenRegister(activeCourse)}
              className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#FF5B79] hover:bg-[#F43F5E] rounded-xl shadow-xs hover:shadow-md transition-all hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <UserPlus className="w-4 h-4 shrink-0" />
              <span>{dict.hero.ctaReserve}</span>
            </button>

            <a
              href="#course-details-section"
              className="w-full sm:w-auto px-5 py-3 text-xs sm:text-sm font-bold text-slate-800 bg-white hover:bg-[#F2EAE0] border border-[#DED4C5] rounded-xl shadow-2xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[44px]"
            >
              <span>{dict.hero.ctaExplore}</span>
              <ArrowDown className="w-4 h-4 text-slate-500" />
            </a>
          </div>
        </div>

        {/* Catchy Dual Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          
          {/* Card 1: AI Developer */}
          <div
            onClick={() => scrollToDetails('ai-developer')}
            className={`p-5 sm:p-7 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between shadow-2xs hover:shadow-md hover:-translate-y-0.5 ${
              activeCourse === 'ai-developer'
                ? 'bg-white border-[#FF5B79] ring-2 ring-[#FF5B79]/15'
                : 'bg-white border-[#E8DFD3] hover:border-slate-400'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-[#EDE7F6] text-[#4A148C] text-[10px] sm:text-[11px] font-black uppercase tracking-wider">
                  {dict.hero.devCardTag}
                </span>
                <span className="text-xl">🐍</span>
              </div>

              <h2 className="text-lg sm:text-2xl font-black text-slate-900 mb-1">
                {dict.hero.devCardTitle}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                {dict.hero.devCardDesc}
              </p>

              {/* Briefly preview items */}
              <div className="space-y-2 text-xs font-semibold text-slate-700 pt-3 border-t border-[#E8DFD3]/60">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#FF5B79] shrink-0" />
                  <span>{isAr ? '3 أشهر، 12 أسبوعاً · جلستان في الأسبوع، ساعة لكل جلسة' : '3 months, 12 weeks · 2 sessions/week, 1 hour each'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                  <span>{isAr ? '100% تطبيق عملي ومشاريع' : '100% hands-on practice and projects'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#5E35B1] shrink-0" />
                  <span>
                    {isAr
                      ? 'فردي (99€) أو في مجموعة (50€)'
                      : 'Individual (€99) or In Group (€50)'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                  <span>{isAr ? 'المكان: عن بُعد' : 'Place: Remote'}</span>
                </div>
              </div>
            </div>

            {/* Single-row card actions */}
            <div className="mt-5 pt-4 border-t border-[#E8DFD3]/60 flex flex-row items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-bold text-slate-700 hover:text-[#FF5B79] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                <span>{isAr ? 'عرض البرنامج' : 'View Programme'}</span>
                <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenRegister('ai-developer');
                }}
                className="px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-bold text-white bg-[#FF5B79] hover:bg-[#F43F5E] rounded-xl shadow-2xs transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span>{dict.cta.signUpCourse}</span>
              </button>
            </div>
          </div>

          {/* Card 2: AI Tools */}
          <div
            onClick={() => scrollToDetails('ai-tools')}
            className={`p-5 sm:p-7 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between shadow-2xs hover:shadow-md hover:-translate-y-0.5 ${
              activeCourse === 'ai-tools'
                ? 'bg-white border-[#FF5B79] ring-2 ring-[#FF5B79]/15'
                : 'bg-white border-[#E8DFD3] hover:border-slate-400'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-md bg-[#FCE4EC] text-[#880E4F] text-[10px] sm:text-[11px] font-black uppercase tracking-wider">
                  {dict.hero.toolsCardTag}
                </span>
                <span className="text-xl">✨</span>
              </div>

              <h2 className="text-lg sm:text-2xl font-black text-slate-900 mb-1">
                {dict.hero.toolsCardTitle}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                {dict.hero.toolsCardDesc}
              </p>

              {/* Briefly preview items */}
              <div className="space-y-2 text-xs font-semibold text-slate-700 pt-3 border-t border-[#E8DFD3]/60">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#FF5B79] shrink-0" />
                  <span>{isAr ? '5 جلسات، ساعة ونصف لكل جلسة' : '5 sessions, 1h30 per each'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                  <span>{isAr ? '100% تطبيق عملي' : '100% hands-on practice'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#5E35B1] shrink-0" />
                  <span>{isAr ? 'المكان: عن بُعد' : 'Place: Remote'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="w-3.5 h-3.5 text-[#FF5B79] shrink-0" />
                  <span>
                    {isAr ? 'السعر: ' : 'Price: '}
                    <span dir="ltr" className="inline-block font-bold text-slate-900">€50</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Single-row card actions */}
            <div className="mt-5 pt-4 border-t border-[#E8DFD3]/60 flex flex-row items-center justify-between gap-2">
              <span className="text-[11px] sm:text-xs font-bold text-slate-700 hover:text-[#FF5B79] inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                <span>{isAr ? 'عرض البرنامج' : 'View Programme'}</span>
                <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenRegister('ai-tools');
                }}
                className="px-2.5 sm:px-4 py-2 text-[11px] sm:text-xs font-bold text-white bg-[#FF5B79] hover:bg-[#F43F5E] rounded-xl shadow-2xs transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 min-h-[38px]"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span>{dict.cta.signUpCourse}</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
