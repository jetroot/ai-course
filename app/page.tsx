'use client';

import React, { useState, useEffect } from 'react';
import { content, Language } from '@/lib/content';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import BrochureDeveloper from '@/components/BrochureDeveloper';
import BrochureTools from '@/components/BrochureTools';
import Footer from '@/components/Footer';
import RegistrationModal from '@/components/RegistrationModal';
import { MessageCircle } from 'lucide-react';

export default function HomePage() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCourse, setActiveCourse] = useState<'ai-developer' | 'ai-tools'>('ai-developer');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [registerModalCourse, setRegisterModalCourse] = useState<'ai-developer' | 'ai-tools'>('ai-developer');

  // Sync dir and lang on document root
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const activeContent = content[lang];
  const isAr = lang === 'ar';

  const handleOpenRegister = (courseId?: 'ai-developer' | 'ai-tools') => {
    setRegisterModalCourse(courseId || activeCourse);
    setIsRegisterOpen(true);
  };

  const handleSelectCourse = (courseId: 'ai-developer' | 'ai-tools') => {
    setActiveCourse(courseId);
  };

  return (
    <div
      className={`min-h-screen bg-[#FAF7F2] text-slate-800 ${
        isAr ? 'font-arabic' : 'font-sans'
      }`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Top Navbar */}
      <Navbar
        lang={lang}
        onLanguageChange={setLang}
        dict={activeContent.dict}
        activeCourse={activeCourse}
        onSelectCourse={handleSelectCourse}
        onOpenRegister={handleOpenRegister}
      />

      {/* Catchy Hero Section */}
      <Hero
        lang={lang}
        dict={activeContent.dict}
        courses={activeContent.courses}
        activeCourse={activeCourse}
        onSelectCourse={handleSelectCourse}
        onOpenRegister={handleOpenRegister}
      />

      {/* Main Course Details Section (Highest priority after Hero) */}
      <main id="course-details-section" className="py-8 sm:py-12">
        
        {/* Section Heading & Course Switcher Tabs */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="text-center mb-5 sm:mb-6">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#FF5B79] block mb-1">
              {isAr ? 'البرنامج التفصيلي للتكوين' : 'Comprehensive Course Details'}
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900">
              {isAr ? 'اختر الدورة للاطلاع على البرنامج الكامل' : 'Select a course to view its full programme'}
            </h2>
          </div>

          <div className="p-1.5 bg-[#F0EAE1] rounded-2xl border border-[#E3D9CC] flex flex-col sm:flex-row gap-1.5 shadow-2xs">
            <button
              onClick={() => handleSelectCourse('ai-developer')}
              className={`flex-1 py-3 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer text-center min-h-[44px] flex items-center justify-center ${
                activeCourse === 'ai-developer'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activeContent.dict.tabs.developerTab}
            </button>

            <button
              onClick={() => handleSelectCourse('ai-tools')}
              className={`flex-1 py-3 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer text-center min-h-[44px] flex items-center justify-center ${
                activeCourse === 'ai-tools'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activeContent.dict.tabs.toolsTab}
            </button>
          </div>
        </div>

        {/* Selected Course Details */}
        {activeCourse === 'ai-developer' ? (
          <BrochureDeveloper
            course={activeContent.courses['ai-developer']}
            lang={lang}
            dict={activeContent.dict}
            onOpenRegister={() => handleOpenRegister('ai-developer')}
          />
        ) : (
          <BrochureTools
            course={activeContent.courses['ai-tools']}
            lang={lang}
            dict={activeContent.dict}
            onOpenRegister={() => handleOpenRegister('ai-tools')}
          />
        )}
      </main>

      {/* How It Works Enrollment Steps */}
      <HowItWorks dict={activeContent.dict} />

      {/* Footer */}
      <Footer
        lang={lang}
        dict={activeContent.dict}
        activeCourse={activeCourse}
        onSelectCourse={handleSelectCourse}
        onOpenRegister={handleOpenRegister}
      />

      {/* WhatsApp Registration Modal */}
      <RegistrationModal
        key={registerModalCourse}
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        lang={lang}
        dict={activeContent.dict}
        courses={activeContent.courses}
        initialCourseId={registerModalCourse}
      />

      {/* Floating Action Button for Direct WhatsApp Contact Only */}
      <div className="fixed bottom-5 right-5 rtl:right-auto rtl:left-5 z-40">
        <a
          href={`https://wa.me/212601792116?text=${encodeURIComponent(
            isAr
              ? 'السلام عليكم، لدي سؤال حول الدورات التدريبية.'
              : 'Hello! I have a question about the AI courses.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={isAr ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'}
          title={isAr ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'}
          className="w-14 h-14 rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-all hover:scale-105"
        >
          <MessageCircle className="w-7 h-7 fill-white/15" />
        </a>
      </div>
    </div>
  );
}
