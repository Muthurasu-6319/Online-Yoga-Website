import React from 'react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/yogaData';
import { openWhatsApp } from '../utils/whatsapp';
import { MessageCircle, Phone, Mail, MapPin, Sparkles, Heart } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onOpenTrialModal: () => void;
  onOpenWhatsAppModal: () => void;
  onOpenPaymentModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onOpenTrialModal,
  onOpenWhatsAppModal,
  onOpenPaymentModal,
}) => {
  return (
    <footer className="bg-[#1E1E1C] text-stone-300 border-t border-[#2D2D2A] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-[#5A5A40] flex items-center justify-center text-[#D4A373] shadow-md">
                🧘
              </div>
              <span className="font-serif-display text-2xl font-medium text-white tracking-wide">
                Prana<span className="text-[#D4A373]">Veda</span>
              </span>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              {lang === 'ta'
                ? 'வீட்டிலிருந்தே யோகா கற்றுக்கொள்ளும் நவீன ஆன்லைன் யோகா நிலையம். அமைதியான மனம் மற்றும் ஆரோக்கியமான வாழ்விற்கு நேரடி வகுப்புகள்.'
                : 'Dedicated to authentic traditional Yoga, therapeutic spine care, weight loss, and Vedic Pranayama through live 2-way Zoom interactive classes.'}
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenWhatsAppModal}
                className="px-5 py-2.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs flex items-center gap-2 shadow-sm transition"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>{lang === 'ta' ? 'வாட்ஸ்அப் உதவி' : 'Chat on WhatsApp'}</span>
              </button>
            </div>
          </div>

          {/* Col 2: Quick Batches */}
          <div className="space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-[#D4A373]">
              {lang === 'ta' ? 'வகுப்புகள்' : 'Online Batches'}
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><a href="#classes" className="hover:text-white transition">Morning Hatha Yoga (6:00 AM)</a></li>
              <li><a href="#classes" className="hover:text-white transition">Power Vinyasa & Fat Burn (7:15 AM)</a></li>
              <li><a href="#classes" className="hover:text-white transition">Back Pain & Spine Therapy (8:30 AM)</a></li>
              <li><a href="#classes" className="hover:text-white transition">Women Hormonal & PCOS Flow (10:00 AM)</a></li>
              <li><a href="#classes" className="hover:text-white transition">Evening Pranayama & Nidra (7:00 PM)</a></li>
            </ul>
          </div>

          {/* Col 3: Student Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-[#D4A373]">
              {lang === 'ta' ? 'விரைவு இணைப்புகள்' : 'Student Access'}
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button onClick={onOpenTrialModal} className="hover:text-white transition text-left">
                  🌟 {lang === 'ta' ? 'இலவச வகுப்பு பதிவு' : 'Book Free Trial Pass'}
                </button>
              </li>
              <li>
                <button onClick={onOpenPaymentModal} className="hover:text-white transition text-left">
                  💳 {lang === 'ta' ? 'ஆன்லைன் சேர்க்கை & கட்டணம்' : 'Online Enrollment & Payment'}
                </button>
              </li>
              <li><a href="#schedule" className="hover:text-white transition">📅 Weekly Live Timetable</a></li>
              <li><a href="#breathing" className="hover:text-white transition">🌬️ Guided Breathwork Room</a></li>
              <li><a href="#faqs" className="hover:text-white transition">❓ Frequently Asked Questions</a></li>
            </ul>
          </div>

          {/* Col 4: Studio Contact & UPI */}
          <div className="space-y-3 text-xs">
            <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-[#D4A373]">
              {lang === 'ta' ? 'தொடர்புக்கு' : 'Studio Contact'}
            </h3>

            <div className="space-y-2 text-stone-400">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
                <span className="text-white font-medium">{STUDIO_CONFIG.displayPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D4A373] shrink-0" />
                <span>{STUDIO_CONFIG.email}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4A373] shrink-0 mt-0.5" />
                <span>{STUDIO_CONFIG.address}</span>
              </div>
            </div>

            {/* Accepted Payments Strip */}
            <div className="pt-2 border-t border-stone-800 space-y-1.5">
              <span className="text-[10px] text-stone-400 font-medium block uppercase tracking-wider">Accepted Payment Modes:</span>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-stone-300 font-mono">
                <span className="bg-[#2D2D2A] px-2.5 py-1 rounded-full border border-stone-800">UPI (GPay / PhonePe)</span>
                <span className="bg-[#2D2D2A] px-2.5 py-1 rounded-full border border-stone-800">Debit / Credit</span>
                <span className="bg-[#2D2D2A] px-2.5 py-1 rounded-full border border-stone-800">Net Banking</span>
              </div>
            </div>
          </div>

        </div>

        {/* Shanti Mantra / Peace Quote */}
        <div className="border-t border-stone-800/80 pt-8 text-center space-y-2">
          <p className="font-serif-display text-sm sm:text-base italic text-[#D4A373]">
            "योगश्चित्तवृत्तिनिरोधः — Yoga is the calming of the fluctuations of the mind."
          </p>
          <p className="text-xs text-stone-400">
            {lang === 'ta' 
              ? 'ஓம் சாந்தி சாந்தி சாந்திஃ • உங்கள் ஆன்லைன் யோகா தோழன்'
              : 'Om Shanti Shanti Shanti • May all beings be healthy, peaceful, and free.'}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <div>
            © {new Date().getFullYear()} PranaVeda Online Yoga Studio. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>100% Encrypted Payments</span>
            <span>•</span>
            <span>Zoom HD Interactive</span>
            <span>•</span>
            <span>Yoga Alliance Certified</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
