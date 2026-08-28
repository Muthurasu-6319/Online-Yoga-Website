import React from 'react';
import { Language } from '../types';
import { TESTIMONIALS } from '../data/yogaData';
import { Star, Quote, CheckCircle, Heart, Sparkles } from 'lucide-react';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  return (
    <section className="py-16 md:py-24 bg-[#ECECE6]/40 border-t border-[#E5E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <Heart className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'மாணவர்களின் அனுபவங்கள்' : 'Real Student Transformations'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? 'எங்கள் மாணவர்களின் வாழ்க்கை மாற்றக் கதைகள்' : 'Loved by 5,000+ Online Practitioners'}
          </h2>

          <p className="text-[#71716A] text-sm sm:text-base leading-relaxed">
            {lang === 'ta'
              ? 'வீட்டிலிருந்தே யோகா கற்று உடல் எடை குறைத்த, முதுகு வலியை போக்கிய மாணவர்களின் உண்மை அனுபவங்கள்.'
              : 'Read real stories of pain relief, sustainable weight loss, and renewed energy.'}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-[32px] p-6 sm:p-7 border border-[#E5E5DF] shadow-sm hover:shadow-lg hover:shadow-[#5A5A40]/5 transition flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                
                {/* Rating & Outcome Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#D4A373]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D4A373]" />
                    ))}
                  </div>

                  <span className="px-3 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-[11px] font-medium">
                    🎯 {t.outcome}
                  </span>
                </div>

                {/* Review Quote */}
                <div className="relative">
                  <Quote className="w-8 h-8 text-[#E5E5DF] absolute -top-3 -left-2 -z-10" />
                  <p className="text-xs sm:text-sm text-[#2D2D2A] italic leading-relaxed">
                    "{lang === 'ta' ? t.tamilReview : t.review}"
                  </p>
                </div>

              </div>

              {/* Author Info */}
              <div className="pt-4 border-t border-[#E5E5DF] flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-[#5A5A40]"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <strong className="text-xs font-semibold text-[#2D2D2A]">{t.name}</strong>
                    {t.verifiedStudent && (
                      <CheckCircle className="w-3.5 h-3.5 text-[#5A5A40] shrink-0" />
                    )}
                  </div>
                  <span className="text-[11px] text-[#71716A] block">
                    {t.city} • <span className="text-[#5A5A40] font-medium">{t.program}</span>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
