'use client';

import React, { useState } from 'react';
import { Language, SiteDictionary } from '@/lib/content';
import { MessageCircle, Menu, X, Languages } from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  dict: SiteDictionary;
  activeCourse: 'ai-developer' | 'ai-tools';
  onSelectCourse: (course: 'ai-developer' | 'ai-tools') => void;
  onOpenRegister: (course?: 'ai-developer' | 'ai-tools') => void;
}

export default function Navbar({
  lang,
  onLanguageChange,
  dict,
  activeCourse,
  onSelectCourse,
  onOpenRegister,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAr = lang === 'ar';

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD3]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20 gap-3 sm:gap-4">
          
          {/* Zone 1: Wordmark */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FF5B79] text-white flex items-center justify-center font-bold text-xs sm:text-sm shadow-xs shrink-0">
              AI
            </div>
            <div>
              <span className="font-extrabold text-sm sm:text-lg md:text-xl text-slate-900 block leading-tight">
                {dict.brand.name}
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-500 font-medium hidden sm:block">
                {dict.brand.subtitle}
              </span>
            </div>
          </div>

          {/* Zone 2: Navigation Links (Course Switchers) */}
          <nav className="hidden lg:flex items-center gap-1.5 p-1 bg-[#F0EAE1] rounded-xl border border-[#E3D9CC]">
            <button
              onClick={() => {
                onSelectCourse('ai-developer');
                document.getElementById('course-details-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeCourse === 'ai-developer'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {dict.nav.courseDeveloper}
            </button>

            <button
              onClick={() => {
                onSelectCourse('ai-tools');
                document.getElementById('course-details-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeCourse === 'ai-tools'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {dict.nav.courseTools}
            </button>
          </nav>

          {/* Zone 3: Language Toggle & WhatsApp CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Language Switcher */}
            <button
              onClick={() => onLanguageChange(isAr ? 'en' : 'ar')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#DED4C5] hover:bg-[#F2EAE0] text-xs font-semibold text-slate-700 bg-white transition-colors cursor-pointer"
              title={isAr ? "Switch to English" : "التبديل إلى العربية"}
            >
              <Languages className="w-3.5 h-3.5 text-[#FF5B79]" />
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            {/* Direct WhatsApp Callout Button */}
            <button
              onClick={() => onOpenRegister(activeCourse)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#FF5B79] hover:bg-[#F43F5E] rounded-xl shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span dir="ltr" className="inline-block">{dict.cta.whatsappNumber}</span>
            </button>

            {/* Mobile & Tablet Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-[#EAE2D6] transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8DFD3] bg-[#FAF7F2] px-4 pt-3 pb-6 shadow-lg">
          <div className="flex flex-col space-y-2">
            <button
              onClick={() => {
                onSelectCourse('ai-developer');
                setMobileMenuOpen(false);
                document.getElementById('course-details-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-4 py-2.5 text-sm font-bold rounded-lg text-left rtl:text-right transition-colors ${
                activeCourse === 'ai-developer'
                  ? 'bg-[#EAE2D6] text-slate-900'
                  : 'text-slate-700 hover:bg-[#F0E9DF]'
              }`}
            >
              {dict.nav.courseDeveloper}
            </button>

            <button
              onClick={() => {
                onSelectCourse('ai-tools');
                setMobileMenuOpen(false);
                document.getElementById('course-details-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-4 py-2.5 text-sm font-bold rounded-lg text-left rtl:text-right transition-colors ${
                activeCourse === 'ai-tools'
                  ? 'bg-[#EAE2D6] text-slate-900'
                  : 'text-slate-700 hover:bg-[#F0E9DF]'
              }`}
            >
              {dict.nav.courseTools}
            </button>

            <div className="pt-3 border-t border-[#E8DFD3] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenRegister(activeCourse);
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-white bg-[#FF5B79] hover:bg-[#F43F5E] rounded-xl shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{dict.nav.reserveWhatsApp}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
