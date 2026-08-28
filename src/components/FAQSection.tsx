import React, { useState } from 'react';
import { Language } from '../types';
import { FAQS } from '../data/yogaData';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface FAQSectionProps {
  lang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ lang }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faqs" className="py-16 md:py-24 bg-[#F5F5F0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'Frequently Asked Questions'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? 'உங்கள் சந்தேகங்களுக்கான விடைகள்' : 'Everything You Need to Know'}
          </h2>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-[24px] border border-[#E5E5DF] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-medium text-[#2D2D2A] text-xs sm:text-sm hover:text-[#5A5A40] transition"
                >
                  <span>{lang === 'ta' ? faq.tamilQuestion : faq.question}</span>
                  <div className="w-6 h-6 rounded-full bg-[#F5F5F0] flex items-center justify-center shrink-0 text-[#71716A]">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#71716A] border-t border-[#E5E5DF] leading-relaxed bg-[#F5F5F0]/40">
                    {lang === 'ta' ? faq.tamilAnswer : faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="bg-[#5A5A40]/10 rounded-[28px] p-6 border border-[#5A5A40]/20 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xs sm:text-sm font-medium text-[#2D2D2A]">
              {lang === 'ta' ? 'வேறு ஏதேனும் சந்தேகங்கள் உள்ளதா?' : 'Have any more specific questions?'}
            </h3>
            <p className="text-xs text-[#71716A] mt-0.5">
              {lang === 'ta' ? 'எங்கள் வாட்ஸ்அப் குழுவிடம் 24/7 எந்த நேரமும் பேசலாம்.' : 'Chat directly with our support team on WhatsApp anytime.'}
            </p>
          </div>

          <button
            onClick={() => openWhatsApp(lang === 'ta' ? 'வணக்கம்! எனக்கு யோகா வகுப்புகள் பற்றி சில கேள்விகள் உள்ளன.' : 'Namaste! I have a question regarding online classes.')}
            className="shrink-0 px-5 py-2.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs flex items-center gap-1.5 transition shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'வாட்ஸ்அப்பில் கேளுங்கள்' : 'Ask on WhatsApp'}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
