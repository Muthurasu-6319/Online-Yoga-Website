import React from 'react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/yogaData';
import { Sparkles, MessageCircle, ShieldCheck, Video, Users, Star, ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface HeroSectionProps {
  lang: Language;
  onOpenTrialModal: () => void;
  onOpenWhatsAppModal: () => void;
  onOpenPaymentModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onOpenTrialModal,
  onOpenWhatsAppModal,
  onOpenPaymentModal,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-24">
      {/* Background Subtle Organic Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-24 right-4 w-96 h-96 rounded-full bg-[#5A5A40]/10 blur-3xl" />
        <div className="absolute top-1/3 -left-20 w-80 h-80 rounded-full bg-[#D4A373]/15 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-72 h-72 rounded-full bg-[#5A5A40]/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & CTA Column */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5A5A40]/10 border border-[#5A5A40]/20 text-[#5A5A40] text-xs font-medium tracking-wide">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4A373] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4A373]"></span>
              </span>
              <span>
                {lang === 'ta' 
                  ? 'நேரடி Zoom யோகா வகுப்புகள் • புதிய பேட்ச் ஆரம்பம்' 
                  : 'Live 2-Way Interactive Zoom Batches • Daily Morning & Evening'}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-6xl font-normal text-[#2D2D2A] leading-[1.12] tracking-tight">
              {lang === 'ta' ? (
                <>
                  வீட்டிலிருந்தே கற்றுக் கொள்ளுங்கள் <br className="hidden sm:inline" />
                  <span className="text-[#5A5A40] italic font-semibold">
                    நேரடி யோகா & தியானம்
                  </span>
                </>
              ) : (
                <>
                  Transform Mind & Body with <br className="hidden sm:inline" />
                  <span className="text-[#5A5A40] italic font-semibold">
                    Live Online Yoga
                  </span> from Home
                </>
              )}
            </h1>

            {/* Subtitle / Description */}
            <p className="text-[#71716A] text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {lang === 'ta' ? (
                'முதுகு வலி நீக்கம், உடல் எடை குறைப்பு, மன அமைதி மற்றும் பிராணாயாம பயிற்சிகள். யோகா அலையன்ஸ் சான்றளிக்கப்பட்ட தலைசிறந்த ஆசிரியர்களின் நேரடி வழிகாட்டுதல்.'
              ) : (
                'Personalized posture correction, weight management, therapeutic back pain relief, and deep pranayama. Join certified masters live via interactive HD Zoom.'
              )}
            </p>

            {/* Key Value Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl mx-auto lg:mx-0 text-xs sm:text-sm text-[#2D2D2A] font-medium">
              <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl border border-[#E5E5DF]">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40] shrink-0" />
                <span>{lang === 'ta' ? 'ஆசிரியரின் நேரடி திருத்தம் (Live Correction)' : 'Live 2-Way Video Posture Correction'}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl border border-[#E5E5DF]">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40] shrink-0" />
                <span>{lang === 'ta' ? 'தவறிய வகுப்புகளுக்கு HD ரெக்கார்டிங்' : 'HD Class Recording Replays Provided'}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl border border-[#E5E5DF]">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40] shrink-0" />
                <span>{lang === 'ta' ? 'வாட்ஸ்அப் VIP வழிகாட்டல் குழு' : 'Dedicated WhatsApp VIP Batch Group'}</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/80 backdrop-blur-xs px-3.5 py-2.5 rounded-2xl border border-[#E5E5DF]">
                <CheckCircle2 className="w-4 h-4 text-[#5A5A40] shrink-0" />
                <span>{lang === 'ta' ? 'UPI & Card சுலப கட்டண வசதி' : 'Instant UPI & Card Payment Options'}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              {/* Primary Trial Button */}
              <button
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-sm shadow-md shadow-[#5A5A40]/20 transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-[#D4A373] group-hover:rotate-12 transition transform" />
                <span>{lang === 'ta' ? 'இலவச வகுப்பை பதிவு செய்க' : 'Book Free Live Trial'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
              </button>

              {/* WhatsApp Enquiry Button */}
              <button
                onClick={onOpenWhatsAppModal}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-[#5A5A40]/5 text-[#5A5A40] border border-[#5A5A40] font-medium text-sm shadow-xs transition flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                <span>{lang === 'ta' ? 'வாட்ஸ்அப் நேரடி விசாரணை' : 'WhatsApp Direct Enquiry'}</span>
              </button>

              {/* Direct Enroll / Pay button */}
              <button
                onClick={onOpenPaymentModal}
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-[#D4A373]/15 hover:bg-[#D4A373]/25 text-[#2D2D2A] border border-[#D4A373]/40 font-medium text-xs transition flex items-center justify-center gap-1.5"
              >
                <span>{lang === 'ta' ? 'கட்டணம் & சேர்க்கை' : 'Enroll & Pay (from ₹249)'}</span>
              </button>
            </div>

            {/* Trust and Social Proof Bar */}
            <div className="pt-4 border-t border-[#E5E5DF] flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#71716A]">
              <div className="flex items-center gap-2">
                <div className="flex text-[#D4A373]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                  ))}
                </div>
                <span className="font-bold text-[#2D2D2A]">4.96/5</span>
                <span>(1,200+ Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#5A5A40]" />
                <span><strong className="text-[#2D2D2A] font-semibold">12,000+</strong> Students Trained</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#5A5A40]" />
                <span>Yoga Alliance & AYUSH Certified</span>
              </div>
            </div>

          </div>

          {/* Right Visual / Live Session Preview Card */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Featured Visual Container */}
            <div className="relative rounded-[32px] overflow-hidden shadow-xl border-4 border-white bg-[#1E1E1C] aspect-4/3 sm:aspect-5/4 lg:aspect-4/5 group">
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80"
                alt="Live Yoga Online Class"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
              />
              
              {/* Overlay Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1C]/90 via-[#1E1E1C]/20 to-transparent pointer-events-none" />

              {/* Live Tag Top Left */}
              <div className="absolute top-4 left-4 bg-[#C25E2B] backdrop-blur-md text-white text-xs font-medium px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                <span>LIVE ZOOM STUDIO</span>
              </div>

              {/* Class Timing Badge Top Right */}
              <div className="absolute top-4 right-4 bg-[#1E1E1C]/80 backdrop-blur-md text-stone-200 text-xs font-medium px-3.5 py-1.5 rounded-full flex items-center gap-1.5 border border-stone-700/60">
                <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
                <span>Batches from 6:00 AM IST</span>
              </div>

              {/* Bottom Card Summary on Image */}
              <div className="absolute bottom-4 inset-x-4 p-5 rounded-[24px] bg-[#1E1E1C]/90 backdrop-blur-md border border-stone-700/60 text-white space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#D4A373] font-medium uppercase tracking-[0.15em] block">
                      Next Live Batch
                    </span>
                    <h2 className="font-serif-display text-lg font-medium text-white">
                      Morning Hatha & Surya Namaskar Flow
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-stone-400 block uppercase">Trainer</span>
                    <span className="text-xs font-medium text-[#D4A373]">Acharya Rajesh</span>
                  </div>
                </div>

                <div className="pt-2.5 flex items-center justify-between gap-2 border-t border-stone-700/60">
                  <span className="text-xs text-stone-300">
                    {lang === 'ta' ? 'இலவசமாக கலந்து கொள்ள' : 'Join 1 Free Session:'}
                  </span>
                  <button
                    onClick={onOpenTrialModal}
                    className="px-4 py-2 rounded-full bg-[#5A5A40] hover:opacity-90 text-white text-xs font-medium transition shadow-sm"
                  >
                    {lang === 'ta' ? 'இப்போதே புக் செய்க' : 'Claim Free Pass'}
                  </button>
                </div>
              </div>
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white p-4 rounded-[24px] shadow-xl border border-[#E5E5DF] flex items-center gap-3 animate-float-slow max-w-[240px]">
              <div className="w-10 h-10 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5 fill-[#25D366] text-[#25D366]" />
              </div>
              <div className="text-left">
                <span className="text-[11px] text-[#71716A] font-medium block">Instant WhatsApp Support</span>
                <span className="text-xs font-semibold text-[#2D2D2A] block">Fast 5-Min Response</span>
              </div>
            </div>

            {/* Floating UPI Badge */}
            <div className="absolute -top-4 -right-2 sm:-right-4 bg-white p-3.5 rounded-[24px] shadow-lg border border-[#E5E5DF] flex items-center gap-2.5 hidden sm:flex">
              <div className="w-8 h-8 rounded-full bg-[#D4A373]/20 text-[#2D2D2A] flex items-center justify-center font-bold text-[11px]">
                UPI
              </div>
              <div>
                <span className="text-[10px] text-[#71716A] uppercase font-semibold block">Easy Payments</span>
                <span className="text-xs font-bold text-[#2D2D2A]">GPay • PhonePe • Card</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
