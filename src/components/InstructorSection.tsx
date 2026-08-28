import React from 'react';
import { Language, Instructor } from '../types';
import { INSTRUCTORS } from '../data/yogaData';
import { Award, Star, Users, MessageCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface InstructorSectionProps {
  lang: Language;
}

export const InstructorSection: React.FC<InstructorSectionProps> = ({ lang }) => {
  const handleConsultTeacher = (teacher: Instructor) => {
    const text = lang === 'ta'
      ? `வணக்கம்! நான் "${teacher.tamilName}" (${teacher.name}) அவர்களிடம் யோகா ஆலோசனை பெற விரும்புகிறேன்.`
      : `Namaste! I would like to book a consultation with ${teacher.name}.`;
    openWhatsApp(text);
  };

  return (
    <section id="instructors" className="py-16 md:py-24 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <Award className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'சான்றளிக்கப்பட்ட யோகா ஆசிரியர்கள்' : 'Certified Yoga Gurus & Physicians'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? 'பாரம்பரியம் & மருத்துவ அறிவார்ந்த வழிகாட்டல்' : 'Learn from Seasoned Masters & Doctors'}
          </h2>

          <p className="text-[#71716A] text-sm sm:text-base leading-relaxed">
            {lang === 'ta'
              ? 'அனைத்து ஆசிரியர்களும் யோகா அலையன்ஸ் (Yoga Alliance RYT 500) மற்றும் ஆயுஷ் (AYUSH) அங்கீகாரம் பெற்றவர்கள்.'
              : 'Our lead instructors bring decades of traditional ashram training and clinical naturopathy expertise.'}
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSTRUCTORS.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-[32px] overflow-hidden border border-[#E5E5DF] shadow-sm hover:shadow-xl hover:shadow-[#5A5A40]/10 transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative aspect-4/3 overflow-hidden bg-[#ECECE6]">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1C]/70 via-transparent to-transparent" />

                {/* Experience Badge */}
                <div className="absolute top-3.5 right-3.5 bg-[#1E1E1C]/80 backdrop-blur-md text-[#D4A373] text-xs font-medium px-3 py-1 rounded-full border border-stone-700/60">
                  {teacher.experience}
                </div>

                {/* Name Overlay */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-serif-display text-xl font-medium">
                    {lang === 'ta' ? teacher.tamilName : teacher.name}
                  </h3>
                  <p className="text-xs text-[#D4A373] font-medium">{teacher.role}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  
                  {/* Rating & Students Row */}
                  <div className="flex items-center justify-between text-xs text-[#71716A] pb-2 border-b border-[#E5E5DF]">
                    <div className="flex items-center gap-1 text-[#D4A373] font-semibold">
                      <Star className="w-3.5 h-3.5 fill-[#D4A373] text-[#D4A373]" />
                      <span>{teacher.rating} Rating</span>
                    </div>
                    <div className="flex items-center gap-1 text-[#71716A] font-medium">
                      <Users className="w-3.5 h-3.5 text-[#5A5A40]" />
                      <span>{teacher.studentsTaught.toLocaleString()}+ Students</span>
                    </div>
                  </div>

                  {/* Certification Pill */}
                  <div className="bg-[#F5F5F0] p-2.5 rounded-2xl text-[11px] text-[#2D2D2A] font-medium border border-[#E5E5DF]">
                    🎖️ {teacher.certification}
                  </div>

                  {/* Bio */}
                  <p className="text-xs text-[#71716A] leading-relaxed">
                    {lang === 'ta' ? teacher.tamilBio : teacher.bio}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {teacher.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-[10px] font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Consultation WhatsApp CTA */}
                <div className="pt-3 border-t border-[#E5E5DF]">
                  <button
                    onClick={() => handleConsultTeacher(teacher)}
                    className="w-full py-2.5 rounded-full bg-[#5A5A40]/10 hover:bg-[#5A5A40]/20 text-[#5A5A40] border border-[#5A5A40]/20 text-xs font-medium flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
                    <span>{lang === 'ta' ? 'ஆசிரியரிடம் பேச வாட்ஸ்அப்' : 'WhatsApp Consultation'}</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
