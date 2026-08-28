import React, { useState, useEffect } from 'react';
import { Language, YogaClass } from '../types';
import { YOGA_CLASSES, STUDIO_CONFIG } from '../data/yogaData';
import { openWhatsApp, createTrialEnquiryMessage } from '../utils/whatsapp';
import { X, Sparkles, Video, CheckCircle, ArrowRight, MessageCircle, Calendar, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface TrialBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  preselectedClass?: YogaClass | null;
}

export const TrialBookingModal: React.FC<TrialBookingModalProps> = ({
  isOpen,
  onClose,
  lang,
  preselectedClass,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedClassTitle, setSelectedClassTitle] = useState(
    preselectedClass ? preselectedClass.title : YOGA_CLASSES[0].title
  );
  const [preferredTime, setPreferredTime] = useState('6:00 AM - 7:00 AM IST (Morning Batch)');
  const [healthConcern, setHealthConcern] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (preselectedClass) {
      setSelectedClassTitle(preselectedClass.title);
      setPreferredTime(preselectedClass.timeSlot);
    }
  }, [preselectedClass, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert(lang === 'ta' ? 'தயவுசெய்து உங்கள் பெயர் மற்றும் வாட்ஸ்அப் எண்ணை உள்ளிடவும்.' : 'Please enter your name and WhatsApp number.');
      return;
    }

    setIsSuccess(true);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {}
  };

  const handleSendToWhatsApp = () => {
    const msg = createTrialEnquiryMessage({
      name: name.trim(),
      phone: phone.trim(),
      className: selectedClassTitle,
      preferredTime: preferredTime,
      healthConcern: healthConcern.trim() || undefined,
    }, lang);
    openWhatsApp(msg);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl border border-[#E5E5DF] overflow-hidden my-auto">
        
        {/* Modal Header */}
        <div className="bg-[#5A5A40] text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#D4A373]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-normal text-white">
                {lang === 'ta' ? 'இலவச நேரடி யோகா வகுப்பு பதிவு' : 'Book Your Free Live Yoga Trial'}
              </h2>
              <span className="text-xs text-stone-200 block mt-0.5">
                100% Free • Interactive HD Zoom Session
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

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {!isSuccess ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[#5A5A40]/10 p-3.5 rounded-2xl border border-[#5A5A40]/20 text-xs text-[#2D2D2A] space-y-1">
                <strong className="text-[#5A5A40]">{lang === 'ta' ? 'முதல் வகுப்பு முற்றிலும் இலவசம்!' : 'Your 1st Live Session is 100% Free!'}</strong>
                <p className="text-[#71716A]">
                  {lang === 'ta'
                    ? 'ஆசிரியருடன் நேரடி வீடியோவில் யோகா செய்து பாருங்கள். லிங்க் வாட்ஸ்அப்பில் உடனடியாக அனுப்பப்படும்.'
                    : 'Experience live posture guidance from our Yoga Acharya directly from your home.'}
                </p>
              </div>

              <div>
                <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                  {lang === 'ta' ? 'உங்கள் பெயர் *' : 'Your Full Name *'}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Muthu / Ananya"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                  {lang === 'ta' ? 'வாட்ஸ்அப் எண் (Zoom லிங்க் பெற) *' : 'WhatsApp Number (For Zoom Link) *'}
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 text-xs sm:text-sm rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                    {lang === 'ta' ? 'விருப்ப வகுப்பு' : 'Class Topic'}
                  </label>
                  <select
                    value={selectedClassTitle}
                    onChange={(e) => setSelectedClassTitle(e.target.value)}
                    className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    {YOGA_CLASSES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                    {lang === 'ta' ? 'பேட்ச் நேரம்' : 'Batch Timing'}
                  </label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-white focus:ring-2 focus:ring-[#5A5A40]"
                  >
                    <option>6:00 AM - 7:00 AM IST (Morning)</option>
                    <option>7:15 AM - 8:15 AM IST (Power Flow)</option>
                    <option>8:30 AM - 9:20 AM IST (Spine Therapy)</option>
                    <option>10:00 AM - 10:55 AM IST (Women Care)</option>
                    <option>6:30 PM - 7:30 PM IST (Evening Flow)</option>
                    <option>7:00 PM - 7:45 PM IST (Pranayama)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-[#2D2D2A] block mb-1">
                  {lang === 'ta' ? 'உடல்நல குறிப்பு / பிரச்சனை (இருப்பின்)' : 'Health Concern (Optional)'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Back stiffness, weight loss goal, knee issue..."
                  value={healthConcern}
                  onChange={(e) => setHealthConcern(e.target.value)}
                  className="w-full p-2.5 text-xs rounded-xl border border-[#E5E5DF] bg-[#F5F5F0]/30 focus:ring-2 focus:ring-[#5A5A40]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <Sparkles className="w-4 h-4 text-[#D4A373]" />
                  <span>{lang === 'ta' ? 'இலவச வகுப்பை உறுதி செய்க' : 'Confirm Free Trial Pass'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center space-y-5 py-2">
              <div className="w-14 h-14 bg-[#5A5A40]/10 text-[#5A5A40] rounded-2xl flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif-display text-2xl font-normal text-[#2D2D2A]">
                  {lang === 'ta' ? 'இலவச பாஸ் தயாராக உள்ளது!' : 'Free Trial Pass Generated!'}
                </h3>
                <p className="text-xs text-[#71716A] mt-1">
                  {lang === 'ta' 
                    ? `வணக்கம் ${name}, உங்கள் நேரடி Zoom அறிமுக வகுப்பு விவரங்கள் தயார்.`
                    : `Namaste ${name}, your free Zoom trial pass for "${selectedClassTitle}" is reserved.`}
                </p>
              </div>

              {/* Instant Zoom Box */}
              <div className="bg-[#1E1E1C] text-white p-5 rounded-[24px] text-left space-y-2.5 border border-[#2D2D2A]">
                <div className="flex items-center justify-between text-xs text-[#D4A373] font-medium">
                  <span className="flex items-center gap-1.5">
                    <Video className="w-4 h-4" /> Live Zoom Meeting
                  </span>
                  <span className="bg-[#5A5A40]/30 px-2.5 py-0.5 rounded-full text-stone-200 text-[10px]">FREE PASS</span>
                </div>
                <div className="text-xs font-mono space-y-1 text-stone-300">
                  <div>Timing: <strong>{preferredTime}</strong></div>
                  <div>Meeting ID: <strong>984 2109 3481</strong></div>
                  <div>Passcode: <strong>PRANAVEDA</strong></div>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleSendToWhatsApp}
                  className="w-full py-3 rounded-full bg-[#5A5A40] hover:opacity-90 text-white font-medium text-xs flex items-center justify-center gap-2 shadow-sm transition"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                  <span>{lang === 'ta' ? 'வாட்ஸ்அப்பில் உறுதி செய்க' : 'Receive Zoom Invite on WhatsApp'}</span>
                </button>

                <button
                  onClick={onClose}
                  className="text-xs text-[#71716A] hover:text-[#2D2D2A] font-medium"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
