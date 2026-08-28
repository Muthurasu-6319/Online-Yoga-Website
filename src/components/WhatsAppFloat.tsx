import React, { useState } from 'react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/yogaData';
import { openWhatsApp } from '../utils/whatsapp';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';

interface WhatsAppFloatProps {
  lang: Language;
  onOpenModal: () => void;
}

export const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({
  lang,
  onOpenModal,
}) => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleDirectChat = () => {
    const text = lang === 'ta'
      ? 'வணக்கம் PranaVeda! நான் ஆன்லைன் யோகா வகுப்பு பற்றி விசாரிக்க விரும்புகிறேன்.'
      : 'Namaste PranaVeda! I would like to enquire about online live yoga batches.';
    openWhatsApp(text);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      
      {/* Speech Bubble Tooltip */}
      {showTooltip && (
        <div className="bg-white text-stone-800 p-3 rounded-2xl shadow-xl border border-stone-200 text-xs max-w-xs animate-float-slow flex items-start gap-2 relative">
          <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1 animate-ping"></div>
          <div>
            <p className="font-bold text-emerald-950">
              {lang === 'ta' ? 'உடனடி வாட்ஸ்அப் உதவி' : 'Chat with Yoga Guru'}
            </p>
            <p className="text-stone-600 text-[11px] mt-0.5">
              {lang === 'ta' ? 'வகுப்பு நேரம் & கட்டணம் பற்றி விசாரிக்க இங்கே கிளிக் செய்யவும்!' : 'Get instant replies on batch timings, trial class & fees!'}
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-stone-400 hover:text-stone-600 ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={onOpenModal}
        className="w-14 h-14 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl flex items-center justify-center relative group transition transform hover:scale-110 active:scale-95"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing Green Halo Ring */}
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-40"></span>

        {/* WhatsApp Icon */}
        <MessageCircle className="w-7 h-7 fill-white text-emerald-600 relative z-10" />

        {/* Online Indicator Dot */}
        <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-amber-400 border-2 border-white rounded-full z-20"></span>
      </button>

    </div>
  );
};
