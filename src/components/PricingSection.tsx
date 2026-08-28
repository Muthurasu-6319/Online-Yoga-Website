import React from 'react';
import { PricingPlan, Language } from '../types';
import { PRICING_PLANS } from '../data/yogaData';
import { Check, Sparkles, MessageCircle, Shield, Flame, HelpCircle } from 'lucide-react';
import { openWhatsApp, createPlanEnquiryMessage } from '../utils/whatsapp';

interface PricingSectionProps {
  lang: Language;
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  lang,
  onSelectPlan,
}) => {
  const handleWhatsAppPlan = (plan: PricingPlan) => {
    const text = createPlanEnquiryMessage(plan, lang);
    openWhatsApp(text);
  };

  return (
    <section id="pricing" className="py-16 md:py-24 bg-[#ECECE6]/40 border-t border-[#E5E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <Flame className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'கட்டண திட்டங்கள்' : 'Transparent & Affordable Pricing'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? 'உங்களுக்கான சிறந்த யோகா திட்டத்தை தேர்வு செய்யுங்கள்' : 'Invest in Your Lifelong Health & Peace'}
          </h2>

          <p className="text-[#71716A] text-sm sm:text-base leading-relaxed">
            {lang === 'ta'
              ? 'மறைமுக கட்டணங்கள் இல்லை. அனைத்து பேட்ச்களுக்கும் நேரடி வழிகாட்டல் மற்றும் வாட்ஸ்அப் ஆதரவு கிடைக்கும்.'
              : 'No hidden charges. All passes include live 2-way Zoom corrections, recordings, and WhatsApp community support.'}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-[32px] p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-[#5A5A40] text-white shadow-2xl shadow-[#5A5A40]/25 ring-2 ring-[#D4A373] -translate-y-1 sm:-translate-y-2'
                  : 'bg-white text-[#2D2D2A] border border-[#E5E5DF] shadow-sm hover:shadow-lg'
              }`}
            >
              {/* Popular / Best Value Badge */}
              {plan.badge && (
                <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10px] font-medium uppercase tracking-[0.15em] shadow-sm whitespace-nowrap ${
                  plan.popular ? 'bg-[#D4A373] text-[#1E1E1C]' : 'bg-[#5A5A40]/10 text-[#5A5A40] border border-[#5A5A40]/20'
                }`}>
                  {plan.badge}
                </div>
              )}

              <div className="space-y-6">
                
                {/* Plan Header */}
                <div>
                  <h3 className={`font-serif-display text-2xl font-medium ${plan.popular ? 'text-white' : 'text-[#2D2D2A]'}`}>
                    {lang === 'ta' ? plan.tamilName : plan.name}
                  </h3>
                  <p className={`text-xs mt-1.5 ${plan.popular ? 'text-stone-200' : 'text-[#71716A]'}`}>
                    {lang === 'ta' ? plan.tamilTagline : plan.tagline}
                  </p>
                </div>

                {/* Price Display */}
                <div className="pt-3 border-t border-[#E5E5DF]/40">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif-display text-3xl sm:text-4xl font-semibold">
                      ₹{plan.price}
                    </span>
                    <span className={`text-xs line-through ${plan.popular ? 'text-stone-300' : 'text-[#71716A]'}`}>
                      ₹{plan.originalPrice}
                    </span>
                  </div>
                  <span className={`text-[11px] block mt-1 ${plan.popular ? 'text-stone-200' : 'text-[#71716A]'}`}>
                    {plan.period === 'single'
                      ? (lang === 'ta' ? '1 நாள் வகுப்பு' : 'Per Live Session')
                      : plan.period === 'quarter'
                      ? (lang === 'ta' ? '3 மாதங்களுக்கு' : 'For 3 Full Months')
                      : (lang === 'ta' ? 'ஒரு மாதத்திற்கு' : 'Per Month')}
                  </span>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-2">
                  <span className={`text-[10px] font-medium uppercase tracking-[0.15em] block ${
                    plan.popular ? 'text-[#D4A373]' : 'text-[#71716A]'
                  }`}>
                    {lang === 'ta' ? 'முக்கிய நன்மைகள்:' : 'What’s Included:'}
                  </span>

                  {(lang === 'ta' ? plan.tamilFeatures : plan.features).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-white/20 text-[#D4A373]' : 'bg-[#5A5A40]/10 text-[#5A5A40]'
                      }`}>
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span className={plan.popular ? 'text-stone-100' : 'text-[#2D2D2A]'}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action Buttons Footer */}
              <div className="pt-8 space-y-2.5 mt-auto">
                
                {/* Pay & Enroll Button */}
                <button
                  onClick={() => onSelectPlan(plan)}
                  className={`w-full py-3 rounded-full font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition transform hover:scale-[1.02] ${
                    plan.popular
                      ? 'bg-white hover:bg-[#F5F5F0] text-[#2D2D2A]'
                      : 'bg-[#5A5A40] hover:opacity-90 text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#D4A373]" />
                  <span>{lang === 'ta' ? 'இப்போதே சேர / Pay' : 'Enroll & Pay Online'}</span>
                </button>

                {/* WhatsApp Query for this plan */}
                <button
                  onClick={() => handleWhatsAppPlan(plan)}
                  className={`w-full py-2.5 rounded-full text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                    plan.popular
                      ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                      : 'bg-[#F5F5F0] hover:bg-[#ECECE6] text-[#2D2D2A] border border-[#E5E5DF]'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]" />
                  <span>{lang === 'ta' ? 'திட்டம் பற்றி வாட்ஸ்அப்' : 'WhatsApp Enquiry'}</span>
                </button>

              </div>

            </div>
          ))}
        </div>

        {/* Security & Guarantee Strip */}
        <div className="bg-white rounded-[24px] p-5 sm:p-6 border border-[#E5E5DF] flex flex-wrap items-center justify-around gap-4 text-xs text-[#71716A]">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#5A5A40]" />
            <span><strong className="text-[#2D2D2A]">100% Secure Checkout:</strong> Instant UPI, Cards, Net Banking</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4A373]" />
            <span><strong className="text-[#2D2D2A]">Instant Confirmation:</strong> Zoom link & WhatsApp receipt</span>
          </div>
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#5A5A40]" />
            <span><strong className="text-[#2D2D2A]">Batch Flexibility:</strong> Switch morning/evening batch anytime</span>
          </div>
        </div>

      </div>
    </section>
  );
};
