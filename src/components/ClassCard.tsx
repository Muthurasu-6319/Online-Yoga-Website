import React from 'react';
import { YogaClass, Language } from '../types';
import { Clock, User, CheckCircle, MessageCircle, Sparkles, Flame } from 'lucide-react';
import { openWhatsApp, createClassEnquiryMessage } from '../utils/whatsapp';

interface ClassCardProps {
  yogaClass: YogaClass;
  lang: Language;
  onEnroll: (yogaClass: YogaClass) => void;
  onBookTrial: (yogaClass: YogaClass) => void;
}

export const ClassCard: React.FC<ClassCardProps> = ({
  yogaClass,
  lang,
  onEnroll,
  onBookTrial,
}) => {
  const handleWhatsAppEnquiry = () => {
    const message = createClassEnquiryMessage(yogaClass, lang);
    openWhatsApp(message);
  };

  return (
    <div className="bg-white rounded-[32px] overflow-hidden border border-[#E5E5DF] shadow-sm hover:shadow-xl hover:shadow-[#5A5A40]/10 transition-all duration-300 flex flex-col group">
      
      {/* Image & Header Tags */}
      <div className="relative aspect-16/10 overflow-hidden bg-[#ECECE6]">
        <img
          src={yogaClass.image}
          alt={yogaClass.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1C]/60 via-transparent to-transparent pointer-events-none" />

        {/* Level Badge Top Left */}
        <div className="absolute top-3.5 left-3.5 bg-[#1E1E1C]/80 backdrop-blur-md text-stone-100 text-xs font-medium px-3 py-1 rounded-full border border-stone-700/60">
          {lang === 'ta' ? yogaClass.tamilLevel : yogaClass.level}
        </div>

        {/* Live Zoom Tag Top Right */}
        <div className="absolute top-3.5 right-3.5 bg-[#5A5A40]/90 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373] animate-pulse"></span>
          <span>Zoom Live</span>
        </div>

        {/* Timing Overlay Bottom */}
        <div className="absolute bottom-3 left-3 right-3 text-white flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{yogaClass.timeSlot}</span>
          </div>
          <div className="bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full">
            <span>{yogaClass.duration}</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-3">
          {/* Titles */}
          <div>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#5A5A40] bg-[#5A5A40]/10 px-2.5 py-0.5 rounded-full inline-block mb-2">
              {yogaClass.category.toUpperCase()}
            </span>
            <h3 className="font-serif-display text-xl font-medium text-[#2D2D2A] group-hover:text-[#5A5A40] transition-colors">
              {lang === 'ta' ? yogaClass.tamilTitle : yogaClass.title}
            </h3>
            {lang === 'ta' && (
              <p className="text-xs text-[#71716A] font-medium">{yogaClass.title}</p>
            )}
          </div>

          {/* Instructor Info */}
          <div className="flex items-center gap-2.5 pt-1 text-xs text-[#71716A]">
            <div className="w-7 h-7 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] flex items-center justify-center font-bold shrink-0">
              <User className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-medium text-[#2D2D2A]">{yogaClass.instructorName}</span>
              <span className="text-[#71716A] block text-[11px]">{yogaClass.instructorRole}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-[#71716A] leading-relaxed line-clamp-2">
            {lang === 'ta' ? yogaClass.tamilDescription : yogaClass.description}
          </p>

          {/* Key Benefits */}
          <div className="space-y-1.5 pt-2 border-t border-[#E5E5DF]">
            {(lang === 'ta' ? yogaClass.tamilBenefits : yogaClass.benefits).slice(0, 3).map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-[#2D2D2A]">
                <CheckCircle className="w-3.5 h-3.5 text-[#5A5A40] shrink-0 mt-0.5" />
                <span className="line-clamp-1">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing & Actions Footer */}
        <div className="pt-4 border-t border-[#E5E5DF] space-y-3">
          
          {/* Price Tag */}
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-2xl font-serif-display font-bold text-[#2D2D2A]">₹{yogaClass.pricePerMonth}</span>
              <span className="text-xs text-[#71716A] font-medium"> / {lang === 'ta' ? 'மாதம்' : 'month'}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[#71716A] uppercase tracking-wider block">Single Class</span>
              <span className="text-xs font-semibold text-[#5A5A40]">₹{yogaClass.dropInPrice}</span>
            </div>
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-2 gap-2">
            
            {/* WhatsApp Enquiry Button */}
            <button
              onClick={handleWhatsAppEnquiry}
              className="px-3 py-2.5 rounded-full bg-[#5A5A40]/10 hover:bg-[#5A5A40]/20 text-[#5A5A40] border border-[#5A5A40]/20 text-xs font-medium flex items-center justify-center gap-1.5 transition"
              title="Enquire on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]" />
              <span>{lang === 'ta' ? 'வாட்ஸ்அப்' : 'WhatsApp'}</span>
            </button>

            {/* Enroll & Pay Button */}
            <button
              onClick={() => onEnroll(yogaClass)}
              className="px-3 py-2.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              <Flame className="w-3.5 h-3.5 text-[#D4A373]" />
              <span>{lang === 'ta' ? 'சேர்க்கை / Pay' : 'Enroll & Pay'}</span>
            </button>

          </div>

          {/* Book Trial Secondary Link */}
          <button
            onClick={() => onBookTrial(yogaClass)}
            className="w-full py-1.5 text-center text-xs font-medium text-[#5A5A40] hover:text-[#2D2D2A] flex items-center justify-center gap-1 transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'இலவச வகுப்புக்கான பதிவு' : 'Book Free 1-Day Trial Pass →'}</span>
          </button>

        </div>

      </div>
    </div>
  );
};
