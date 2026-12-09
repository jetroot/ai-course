'use client';

import React from 'react';
import { CourseBrochureData, Language, SiteDictionary } from '@/lib/content';
import {
  MessageCircle,
  UserPlus,
  Image as ImageIcon,
  Video,
  Mic,
  Monitor,
  FileSpreadsheet,
  FileText,
  Globe,
  Bot,
} from 'lucide-react';

interface BrochureToolsProps {
  course: CourseBrochureData;
  lang: Language;
  dict: SiteDictionary;
  onOpenRegister: () => void;
}

export default function BrochureTools({
  course,
  lang,
  dict,
  onOpenRegister,
}: BrochureToolsProps) {
  const isAr = lang === 'ar';

  const renderModuleIcon = (iconType: string) => {
    switch (iconType) {
      case 'image':
        return <ImageIcon className="w-6 h-6 text-[#D81B60]" />;
      case 'video':
        return <Video className="w-6 h-6 text-[#5E35B1]" />;
      case 'voice':
        return <Mic className="w-6 h-6 text-[#00695C]" />;
      case 'presentation':
        return <Monitor className="w-6 h-6 text-[#2E7D32]" />;
      case 'excel':
        return <FileSpreadsheet className="w-6 h-6 text-[#00695C]" />;
      case 'word':
        return <FileText className="w-6 h-6 text-[#D81B60]" />;
      case 'website':
        return <Globe className="w-6 h-6 text-[#E65100]" />;
      case 'agent':
        return <Bot className="w-6 h-6 text-[#5E35B1]" />;
      default:
        return <Bot className="w-6 h-6 text-[#5E35B1]" />;
    }
  };

  const getModuleCardColor = (pastel: string) => {
    switch (pastel) {
      case 'pink':
        return 'bg-[#FCE4EC] border-[#F8BBD0]';
      case 'purple':
        return 'bg-[#EDE7F6] border-[#D1C4E9]';
      case 'teal':
        return 'bg-[#E0F2F1] border-[#B2DFDB]';
      case 'green':
        return 'bg-[#E8F5E9] border-[#C8E6C9]';
      case 'orange':
        return 'bg-[#FFF3E0] border-[#FFE0B2]';
      default:
        return 'bg-[#FAF5EE] border-[#E8DFD3]';
    }
  };

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      
      {/* SECTION 1: UNIFIED COURSE HEADER & BRIEFLY */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-[#E8DFD3] shadow-2xs space-y-8">
        
        {/* Course Header */}
        <div className="pb-6 border-b border-[#E8DFD3]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FF5B79] text-white text-[11px] font-black uppercase tracking-wider">
                {course.topBadge}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#EAE2D6] text-slate-800 text-[11px] font-black uppercase tracking-wider">
                {course.formatBadge}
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

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {course.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-700 font-medium max-w-2xl leading-relaxed">
            {course.subtitle}
          </p>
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
            {/* 5 sessions, 1h30 per each */}
            <div className="bg-[#EDE7F6] border border-[#D1C4E9] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">📅</span>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#4A148C]">
                  {course.atAGlance.duration}
                </span>
                <span className="text-xs text-[#5E35B1] font-medium">
                  {course.atAGlance.durationSub}
                </span>
              </div>
            </div>

            {/* 100% hands-on practice */}
            <div className="bg-[#FFF9C4] border border-[#FFF59D] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">🛠️</span>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#F57F17]">
                  {course.atAGlance.practice}
                </span>
                <span className="text-xs text-[#F57F17] font-medium">
                  {course.atAGlance.practiceSub}
                </span>
              </div>
            </div>

            {/* Place: Remote */}
            <div className="bg-[#E8F5E9] border border-[#C8E6C9] rounded-2xl p-4 flex flex-col justify-between">
              <div className="w-9 h-9 rounded-xl bg-white/80 flex items-center justify-center mb-1.5">
                <Globe className="w-5 h-5 text-[#2E7D32]" />
              </div>
              <div>
                <span className="block text-base sm:text-lg font-black text-[#1B5E20]">
                  {course.remoteFormat?.tag || (isAr ? 'عن بُعد' : 'Remote')}
                </span>
                <span className="text-xs text-[#2E7D32] font-medium">
                  {isAr ? 'تكوين مباشر 100%' : '100% live remote'}
                </span>
              </div>
            </div>

            {/* Price: €50 */}
            <div className="bg-[#FCE4EC] border border-[#F8BBD0] rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-2xl mb-1.5">💳</span>
              <div>
                <span dir="ltr" className="block text-base sm:text-lg font-black text-[#880E4F] rtl:text-right">
                  {course.atAGlance.pricing || '€50'}
                </span>
                <span className="text-xs text-[#AD1457] font-medium">
                  {course.atAGlance.pricingSub}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: COURSE PROGRAMME (8 Modules in 2-Column Grid) */}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 mb-8">
          {course.programme.modules.map((mod) => (
            <div
              key={mod.id}
              className={`p-4 sm:p-5 rounded-2xl border flex items-start gap-3 sm:gap-4 transition-transform hover:-translate-y-0.5 shadow-2xs ${getModuleCardColor(
                mod.pastelColor
              )}`}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/80 flex items-center justify-center shrink-0 shadow-2xs">
                {renderModuleIcon(mod.iconType)}
              </div>

              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">
                  {mod.badge}
                </span>
                <h3 className="text-sm sm:text-base font-black text-slate-900 leading-snug">
                  {mod.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">
                  {mod.description}
                </p>
              </div>
            </div>
          ))}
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

    </article>
  );
}
