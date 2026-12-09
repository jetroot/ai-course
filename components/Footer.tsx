'use client';

import React from 'react';
import { Language, SiteDictionary } from '@/lib/content';
import { MessageCircle, Globe, UserPlus } from 'lucide-react';

interface FooterProps {
  lang: Language;
  dict: SiteDictionary;
  activeCourse: 'ai-developer' | 'ai-tools';
  onSelectCourse: (course: 'ai-developer' | 'ai-tools') => void;
  onOpenRegister: (course?: 'ai-developer' | 'ai-tools') => void;
}

export default function Footer({
  lang,
  dict,
  activeCourse,
  onSelectCourse,
  onOpenRegister,
}: FooterProps) {
  const isAr = lang === 'ar';

  const scrollToCourse = (courseId: 'ai-developer' | 'ai-tools') => {
    onSelectCourse(courseId);
    const el = document.getElementById('course-details-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FAF7F2] border-t border-[#E8DFD3] text-slate-600 text-xs py-10 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dedicated WhatsApp Question & Sign Up Banner */}
        <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-white border border-[#E8DFD3] shadow-2xs flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left rtl:md:text-right">
            <span className="text-base sm:text-xl font-black text-slate-900 block">
              {dict.cta.questionPrompt}
            </span>
            <span className="text-xs sm:text-sm text-slate-600 mt-1 block">
              {isAr
                ? 'فريقنا متاح على واتساب للرد على جميع استفساراتك ومساعدتك في التسجيل: '
                : 'Message us directly on WhatsApp for any questions or enrollment help: '}
              <span dir="ltr" className="inline-block font-bold">06 01 79 21 16</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://wa.me/212601792116"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FF5B79] hover:bg-[#F43F5E] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors whitespace-nowrap min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>
                {isAr ? 'واتساب: ' : 'WhatsApp: '}
                <span dir="ltr" className="inline-block">06 01 79 21 16</span>
              </span>
            </a>

            <button
              onClick={() => onOpenRegister(activeCourse)}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FAF5EE] hover:bg-[#F0EAE1] border border-[#DED4C5] text-slate-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              <UserPlus className="w-4 h-4 text-[#FF5B79]" />
              <span>{dict.cta.signUpCourse}</span>
            </button>
          </div>
        </div>

        {/* Clean Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 pb-8 border-b border-[#E8DFD3]">
          
          {/* Col 1: Brand */}
          <div className="space-y-2.5">
            <span className="font-black text-slate-900 text-sm block">
              {dict.brand.name}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              {dict.brand.subtitle}
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2E7D32] pt-1">
              <Globe className="w-4 h-4 shrink-0" />
              <span>{isAr ? 'المكان: عن بُعد (Remote)' : 'Place: Remote'}</span>
            </div>
          </div>

          {/* Col 2: Courses */}
          <div className="space-y-3">
            <span className="font-black text-slate-900 text-sm block">
              {isAr ? 'الدورات التدريبية' : 'Courses'}
            </span>
            <div className="space-y-2">
              <button
                onClick={() => scrollToCourse('ai-developer')}
                className={`block text-left rtl:text-right hover:text-[#FF5B79] font-semibold transition-colors cursor-pointer ${
                  activeCourse === 'ai-developer' ? 'text-[#FF5B79]' : 'text-slate-700'
                }`}
              >
                {dict.nav.courseDeveloper}
              </button>
              <button
                onClick={() => scrollToCourse('ai-tools')}
                className={`block text-left rtl:text-right hover:text-[#FF5B79] font-semibold transition-colors cursor-pointer ${
                  activeCourse === 'ai-tools' ? 'text-[#FF5B79]' : 'text-slate-700'
                }`}
              >
                {dict.nav.courseTools}
              </button>
            </div>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-3">
            <span className="font-black text-slate-900 text-sm block">
              {dict.nav.contact}
            </span>
            <div className="space-y-2">
              <a
                href="https://wa.me/212601792116"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-800 font-bold hover:text-[#FF5B79] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#FF5B79] shrink-0" />
                <span>
                  {isAr ? 'واتساب: ' : 'WhatsApp: '}
                  <span dir="ltr" className="inline-block">06 01 79 21 16</span>
                </span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px] text-center sm:text-left">
          <span>© {new Date().getFullYear()} {dict.brand.name}.</span>
          <span>
            {dict.cta.questionPrompt}:{' '}
            <span dir="ltr" className="inline-block font-semibold">06 01 79 21 16</span>
          </span>
        </div>

      </div>
    </footer>
  );
}
