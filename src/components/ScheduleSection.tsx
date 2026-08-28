import React, { useState } from 'react';
import { Language, ScheduleSlot } from '../types';
import { SCHEDULE_DATA } from '../data/yogaData';
import { Calendar, Clock, User, Sparkles, MessageCircle, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface ScheduleSectionProps {
  lang: Language;
  onOpenPaymentModal: (classId?: string) => void;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({
  lang,
  onOpenPaymentModal,
}) => {
  const [selectedDay, setSelectedDay] = useState<string>('Mon');
  const [filterPeriod, setFilterPeriod] = useState<'all' | 'morning' | 'evening'>('all');

  const daysList: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[] = [
    'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'
  ];

  const dayLabelsEn: Record<string, string> = {
    Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday', Sun: 'Sunday'
  };

  const dayLabelsTa: Record<string, string> = {
    Mon: 'திங்கள்', Tue: 'செவ்வாய்', Wed: 'புதன்', Thu: 'வியாழன்', Fri: 'வெள்ளி', Sat: 'சனி', Sun: 'ஞாயிறு'
  };

  const filteredSlots = SCHEDULE_DATA.filter((slot) => {
    const matchesDay = slot.days.includes(selectedDay as any);
    const matchesPeriod = filterPeriod === 'all' || slot.period === filterPeriod;
    return matchesDay && matchesPeriod;
  });

  const handleEnquireSlot = (slot: ScheduleSlot) => {
    const text = lang === 'ta'
      ? `வணக்கம்! நான் ${dayLabelsTa[selectedDay]} (${selectedDay}) அன்று நடைபெறும் "${slot.tamilClassName}" (${slot.time}) பேட்ச்சில் இணைய விரும்புகிறேன்.`
      : `Namaste! I would like to join the ${dayLabelsEn[selectedDay]} batch for "${slot.className}" at ${slot.time}.`;
    openWhatsApp(text);
  };

  return (
    <section id="schedule" className="py-16 md:py-24 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <Calendar className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'நேரடி வகுப்பு அட்டவணை' : 'Weekly Live Timetable'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? 'வாராந்திர நேரடி பேட்ச் அட்டவணை' : 'Find a Batch That Fits Your Routine'}
          </h2>

          <p className="text-[#71716A] text-sm sm:text-base leading-relaxed">
            {lang === 'ta'
              ? 'காலை 6:00 மணி முதல் இரவு 8:00 மணி வரை உங்கள் வேலை நேரத்திற்கு ஏற்ப ஆன்லைன் வகுப்புகளை தேர்ந்தெடுக்கலாம்.'
              : 'Flexible daily morning and evening slots designed for working professionals, homemakers, and beginners.'}
          </p>
        </div>

        {/* Filters: Day Selector & Time Period */}
        <div className="bg-white p-6 sm:p-8 rounded-[32px] border border-[#E5E5DF] shadow-sm space-y-6">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Days Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {daysList.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all shrink-0 ${
                    selectedDay === day
                      ? 'bg-[#5A5A40] text-white shadow-md shadow-[#5A5A40]/20'
                      : 'bg-[#F5F5F0] text-[#2D2D2A] hover:bg-[#ECECE6] border border-[#E5E5DF]'
                  }`}
                >
                  <span className="block">{day}</span>
                  <span className="text-[10px] font-normal opacity-80 block">
                    {lang === 'ta' ? dayLabelsTa[day] : dayLabelsEn[day].slice(0, 3)}
                  </span>
                </button>
              ))}
            </div>

            {/* Morning / Evening Filter */}
            <div className="flex items-center bg-[#F5F5F0] p-1 rounded-full shrink-0 w-full sm:w-auto justify-center border border-[#E5E5DF]">
              <button
                onClick={() => setFilterPeriod('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition ${
                  filterPeriod === 'all' ? 'bg-white text-[#2D2D2A] shadow-xs' : 'text-[#71716A]'
                }`}
              >
                All Times
              </button>
              <button
                onClick={() => setFilterPeriod('morning')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 transition ${
                  filterPeriod === 'morning' ? 'bg-white text-[#2D2D2A] shadow-xs' : 'text-[#71716A]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 text-[#D4A373]" />
                Morning
              </button>
              <button
                onClick={() => setFilterPeriod('evening')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-1 transition ${
                  filterPeriod === 'evening' ? 'bg-white text-[#2D2D2A] shadow-xs' : 'text-[#71716A]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 text-[#5A5A40]" />
                Evening
              </button>
            </div>

          </div>

          {/* Schedule List for Selected Day */}
          <div className="space-y-3 pt-2">
            {filteredSlots.length > 0 ? (
              filteredSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="bg-[#F5F5F0]/60 hover:bg-[#ECECE6]/70 p-4 sm:p-5 rounded-[24px] border border-[#E5E5DF] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                >
                  {/* Left: Timing & Class Name */}
                  <div className="flex items-start sm:items-center gap-4">
                    
                    {/* Time Pill */}
                    <div className="w-28 shrink-0 bg-white p-2.5 rounded-2xl border border-[#E5E5DF] text-center shadow-2xs">
                      <div className="flex items-center justify-center gap-1 text-[#5A5A40] text-xs font-bold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{slot.time.split('-')[0]}</span>
                      </div>
                      <span className="text-[10px] text-[#71716A] font-medium block">
                        {slot.time.split('-')[1]}
                      </span>
                    </div>

                    {/* Class Details */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                          slot.period === 'morning' ? 'bg-[#D4A373]/20 text-[#2D2D2A]' : 'bg-[#5A5A40]/15 text-[#5A5A40]'
                        }`}>
                          {slot.period === 'morning' ? 'MORNING FLOW' : 'EVENING WIND-DOWN'}
                        </span>
                        <span className="text-xs text-[#71716A] font-medium">
                          Intensity: <strong className="text-[#2D2D2A]">{slot.intensity}</strong>
                        </span>
                      </div>

                      <h3 className="font-serif-display text-base sm:text-lg font-medium text-[#2D2D2A] group-hover:text-[#5A5A40] transition-colors">
                        {lang === 'ta' ? slot.tamilClassName : slot.className}
                      </h3>

                      <div className="flex items-center gap-2 text-xs text-[#71716A]">
                        <User className="w-3.5 h-3.5 text-[#5A5A40]" />
                        <span>Trainer: <strong className="text-[#2D2D2A]">{slot.instructor}</strong></span>
                        <span className="text-stone-300">•</span>
                        <span className="text-[#5A5A40] font-semibold">{slot.level}</span>
                      </div>
                    </div>

                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0 w-full sm:w-auto">
                    
                    {/* WhatsApp Quick Join */}
                    <button
                      onClick={() => handleEnquireSlot(slot)}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-full bg-[#5A5A40]/10 hover:bg-[#5A5A40]/20 text-[#5A5A40] border border-[#5A5A40]/20 text-xs font-medium flex items-center justify-center gap-1.5 transition"
                      title="Enquire on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]" />
                      <span>WhatsApp Batch</span>
                    </button>

                    {/* Enroll Button */}
                    <button
                      onClick={() => onOpenPaymentModal(slot.classId)}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-full bg-[#5A5A40] hover:opacity-90 text-white text-xs font-medium flex items-center justify-center gap-1 transition shadow-sm"
                    >
                      <span>Enroll & Pay</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                  </div>

                </div>
              ))
            ) : (
              <div className="text-center py-10 bg-[#F5F5F0] rounded-[24px]">
                <p className="text-[#71716A] text-xs">No batches found for this selection.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
