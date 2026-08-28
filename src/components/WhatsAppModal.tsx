import React, { useState } from 'react';
import { Language } from '../types';
import { STUDIO_CONFIG, YOGA_CLASSES } from '../data/yogaData';
import { openWhatsApp } from '../utils/whatsapp';
import { X, MessageCircle, Send, Sparkles, Phone, HelpCircle } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [topic, setTopic] = useState<'trial' | 'timings' | 'pricing' | 'therapy' | 'custom'>('trial');
  const [name, setName] = useState('');
  const [customMsg, setCustomMsg] = useState('');

  if (!isOpen) return null;

  const quickTopics = [
    { id: 'trial', label: lang === 'ta' ? 'இலவச வகுப்பு (Free Trial)' : 'Free Trial Pass' },
    { id: 'timings', label: lang === 'ta' ? 'பேட்ச் நேரங்கள் (Timings)' : 'Batch Timings' },
    { id: 'pricing', label: lang === 'ta' ? 'கட்டணம் & சலுகை (Offers)' : 'Fees & Monthly Pass' },
    { id: 'therapy', label: lang === 'ta' ? 'முதுகு வலி சிகிச்சை (Therapy)' : 'Back Pain / Therapy' },
    { id: 'custom', label: lang === 'ta' ? '1-on-1 தனிநபர் யோகா' : 'Personal 1-on-1' },
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();

    let defaultText = '';
    const studentIntro = name.trim() ? (lang === 'ta' ? `நான் ${name.trim()}. ` : `My name is ${name.trim()}. `) : '';

    if (lang === 'ta') {
      switch (topic) {
        case 'trial':
          defaultText = `வணக்கம் PranaVeda Yoga! 🙏 ${studentIntro}எனக்கு ஆன்லைன் நேரடி யோகா இலவச அறிமுக வகுப்பு (Free Trial Class) லிங்க் அனுப்பவும்.`;
          break;
        case 'timings':
          defaultText = `வணக்கம் PranaVeda Yoga! 🙏 ${studentIntro}காலை மற்றும் மாலை நேரடி யோகா பேட்ச் நேர விவரங்களை அறிய விரும்புகிறேன்.`;
          break;
        case 'pricing':
          defaultText = `வணக்கம்! ${studentIntro}மாதாந்திர அன்லிமிடெட் யோகா பாஸ் மற்றும் சலுகை கட்டண விவரங்களை தெரிவிக்கவும்.`;
          break;
        case 'therapy':
          defaultText = `வணக்கம் டாக்டர்! 🙏 ${studentIntro}எனக்கு முதுகு வலி / உடல் உபாதை உள்ளது. சிகிச்சை யோகா வகுப்பு பற்றிய விவரங்களை தெரிவிக்கவும்.`;
          break;
        case 'custom':
          defaultText = `வணக்கம்! ${studentIntro}எனக்கு 1-on-1 தனிநபர் நேரடி யோகா பயிற்சி (Personal Yoga Coaching) தேவைப்படுகிறது.`;
          break;
      }
    } else {
      switch (topic) {
        case 'trial':
          defaultText = `Namaste PranaVeda Team! 🙏 ${studentIntro}I would like to get the Zoom invite for the Free Live Trial Yoga Class.`;
          break;
        case 'timings':
          defaultText = `Namaste! ${studentIntro}Could you please share the full morning and evening live batch timetable?`;
          break;
        case 'pricing':
          defaultText = `Namaste! ${studentIntro}I would like details about the Monthly Unlimited Pass and ongoing discount packages.`;
          break;
        case 'therapy':
          defaultText = `Namaste Doctor! 🙏 ${studentIntro}I have back pain / desk posture issues and would like consultation for therapeutic yoga.`;
          break;
        case 'custom':
          defaultText = `Namaste! ${studentIntro}I am looking for 1-on-1 Private Live Yoga Coaching. Please share available slots.`;
          break;
      }
    }

    const finalText = customMsg.trim() ? `${defaultText}\n\n📝 Note: ${customMsg.trim()}` : defaultText;
    openWhatsApp(finalText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-[32px] shadow-2xl border border-[#E5E5DF] overflow-hidden my-auto">
        
        {/* Header */}
        <div className="bg-[#5A5A40] text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#D4A373]">
              <MessageCircle className="w-6 h-6 fill-[#25D366] text-[#25D366]" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-normal text-white">
                {lang === 'ta' ? 'வாட்ஸ்அப் நேரடி விசாரணை' : 'WhatsApp Direct Enquiry'}
              </h2>
              <span className="text-xs text-stone-200 flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse"></span>
                Official Studio: {STUDIO_CONFIG.displayPhone}
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSend} className="p-6 space-y-4">
          
          <div>
            <label className="text-xs font-medium text-[#2D2D2A] block mb-1.5">
              {lang === 'ta' ? 'விசாரணை தலைப்பு' : 'What would you like to enquire about?'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {quickTopics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTopic(t.id as any)}
                  className={`p-2.5 rounded-2xl text-xs text-left border transition ${
                    topic === t.id
                      ? 'bg-[#5A5A40] text-white border-[#5A5A40] font-medium shadow-sm'
                      : 'bg-[#F5F5F0] border-[#E5E5DF] text-[#2D2D2A] hover:bg-[#ECECE6]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
              {lang === 'ta' ? 'உங்கள் பெயர் (விருப்பம்)' : 'Your Name (Optional)'}
            </label>
            <input
              type="text"
              placeholder="e.g. Ramesh / Soundarya"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
              {lang === 'ta' ? 'கூடுதல் செய்தி அல்லது கேள்வி (விருப்பம்)' : 'Additional Question / Message (Optional)'}
            </label>
            <textarea
              rows={3}
              placeholder={lang === 'ta' ? 'உங்களுக்கு ஏதேனும் சந்தேகங்கள் இருந்தால் இங்கே எழுதலாம்...' : 'Any specific timings or questions you want to ask...'}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition transform hover:scale-[1.01]"
            >
              <Send className="w-4 h-4 text-[#D4A373]" />
              <span>{lang === 'ta' ? 'வாட்ஸ்அப்பில் செய்தி அனுப்புக' : 'Start WhatsApp Chat Now'}</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
