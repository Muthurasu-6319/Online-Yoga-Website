import React, { useState } from 'react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/yogaData';
import { MessageCircle, Sparkles, Menu, X, Globe, Calendar, Flame, Phone } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface NavbarProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenTrialModal: () => void;
  onOpenWhatsAppModal: () => void;
  onOpenPaymentModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onLanguageChange,
  onOpenTrialModal,
  onOpenWhatsAppModal,
  onOpenPaymentModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '#classes', label: lang === 'ta' ? 'வகுப்புகள்' : 'Live Classes' },
    { href: '#schedule', label: lang === 'ta' ? 'நேர அட்டவணை' : 'Schedule' },
    { href: '#breathing', label: lang === 'ta' ? 'பிராணாயாமம்' : 'Breathing Room' },
    { href: '#pricing', label: lang === 'ta' ? 'கட்டணம்' : 'Pricing Plans' },
    { href: '#instructors', label: lang === 'ta' ? 'ஆசிரியர்கள்' : 'Instructors' },
    { href: '#faqs', label: lang === 'ta' ? 'கேள்விகள்' : 'FAQs' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F0]/90 backdrop-blur-md border-b border-[#E5E5DF] transition-all">
      {/* Top Notification Bar */}
      <div className="bg-[#5A5A40] text-stone-100 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A373] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4A373]"></span>
            </span>
            <span className="font-medium tracking-wide">
              {lang === 'ta' 
                ? 'புதிய காலை & மாலை ஆன்லைன் பேட்ச் சேர்க்கை தொடங்குகிறது! முதல் வகுப்பு இலவசம்.'
                : 'Next Online Batch Starting Monday! Book 1st Live Class Free.'}
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-[#D4A373] font-medium">Zoom HD Live Interactive</span>
            <button 
              onClick={() => openWhatsApp(lang === 'ta' ? 'வணக்கம்! நான் ஆன்லைன் யோகா வகுப்பு பற்றி விசாரிக்க விரும்புகிறேன்.' : 'Namaste! I would like to enquire about online yoga classes.')}
              className="text-xs font-semibold hover:text-white flex items-center gap-1 transition"
            >
              <Phone className="w-3 h-3 text-[#D4A373]" />
              {STUDIO_CONFIG.displayPhone}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-[#5A5A40] flex items-center justify-center text-white shadow-md shadow-[#5A5A40]/20 group-hover:scale-105 transition transform">
              {/* Lotus / Sun Yogic Icon */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
                <path d="M12 7l0 2" />
                <path d="M12 15l0 2" />
                <path d="M7 12l2 0" />
                <path d="M15 12l2 0" />
              </svg>
            </div>
            <div>
              <span className="font-serif-display text-2xl font-semibold tracking-tight text-[#2D2D2A] block leading-tight">
                Prana<span className="text-[#5A5A40] italic">Veda</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#5A5A40] font-medium block">
                Online Sanctuary
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#2D2D2A]/80 hover:text-[#5A5A40] text-xs uppercase tracking-widest font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Language Switcher */}
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'ta' : 'en')}
              className="px-3 py-1.5 rounded-full border border-[#E5E5DF] text-xs font-medium text-[#2D2D2A] hover:bg-white flex items-center gap-1.5 transition"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-[#5A5A40]" />
              <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>

            {/* WhatsApp Enquiry Button */}
            <button
              onClick={onOpenWhatsAppModal}
              className="px-4 py-2 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] hover:bg-[#5A5A40]/20 border border-[#5A5A40]/20 text-xs font-medium flex items-center gap-1.5 transition"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]" />
              <span>WhatsApp Enquiry</span>
            </button>

            {/* Free Trial Button */}
            <button
              onClick={onOpenTrialModal}
              className="px-5 py-2.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white text-xs font-medium flex items-center gap-2 transition shadow-md shadow-[#5A5A40]/20"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>{lang === 'ta' ? 'இலவச வகுப்பு' : 'Start Journey'}</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center space-x-2 sm:hidden">
            <button
              onClick={() => onLanguageChange(lang === 'en' ? 'ta' : 'en')}
              className="px-2.5 py-1 rounded-full border border-[#E5E5DF] text-xs font-medium text-[#2D2D2A]"
            >
              {lang === 'en' ? 'தமிழ்' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#2D2D2A] hover:bg-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#F5F5F0] border-b border-[#E5E5DF] px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-2 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-[#2D2D2A] font-medium hover:bg-white text-sm uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E5E5DF] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full py-3 rounded-full bg-[#5A5A40] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md shadow-[#5A5A40]/20"
            >
              <Sparkles className="w-4 h-4 text-[#D4A373]" />
              {lang === 'ta' ? 'இலவச யோகா வகுப்பு பதிவு' : 'Book Free Trial Class'}
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWhatsAppModal();
              }}
              className="w-full py-3 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] border border-[#5A5A40]/20 font-medium text-sm flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
              WhatsApp Direct Enquiry
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPaymentModal();
              }}
              className="w-full py-2.5 rounded-full border border-[#E5E5DF] text-[#2D2D2A] font-medium text-xs flex items-center justify-center gap-1.5"
            >
              <Flame className="w-3.5 h-3.5 text-[#D4A373]" />
              {lang === 'ta' ? 'ஆன்லைன் கட்டணம் & சேர்க்கை' : 'Online Payment & Enrollment'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
