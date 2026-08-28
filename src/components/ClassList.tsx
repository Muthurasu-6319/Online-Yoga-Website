import React, { useState } from 'react';
import { YogaClass, Language } from '../types';
import { YOGA_CLASSES } from '../data/yogaData';
import { ClassCard } from './ClassCard';
import { Sparkles, MessageCircle, Filter, Search } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

interface ClassListProps {
  lang: Language;
  onEnrollClass: (yogaClass: YogaClass) => void;
  onBookTrialClass: (yogaClass: YogaClass) => void;
}

export const ClassList: React.FC<ClassListProps> = ({
  lang,
  onEnrollClass,
  onBookTrialClass,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: lang === 'ta' ? 'அனைத்து வகுப்புகள்' : 'All Programs' },
    { id: 'hatha', label: lang === 'ta' ? 'ஹத யோகா' : 'Hatha Flow' },
    { id: 'vinyasa', label: lang === 'ta' ? 'எடை குறைப்பு' : 'Weight Loss / Vinyasa' },
    { id: 'therapeutic', label: lang === 'ta' ? 'முதுகு வலி சிகிச்சை' : 'Spine & Back Pain' },
    { id: 'pranayama', label: lang === 'ta' ? 'பிராணாயாமம் & தியானம்' : 'Pranayama & Sleep' },
    { id: 'women', label: lang === 'ta' ? 'பெண்கள் நலம்' : 'Women’s Wellness' },
  ];

  const levels = [
    { id: 'all', label: 'All Levels' },
    { id: 'Beginner', label: 'Beginner' },
    { id: 'Intermediate', label: 'Intermediate' },
  ];

  const filteredClasses = YOGA_CLASSES.filter((c) => {
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || c.level === selectedLevel || c.level === 'All Levels';
    const matchesSearch = 
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tamilTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  return (
    <section id="classes" className="py-16 md:py-24 bg-[#ECECE6]/50 border-y border-[#E5E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'ஆன்லைன் நேரடி வகுப்புகள்' : 'Interactive Live Batches'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? 'உங்கள் உடல்நலத்திற்கேற்ற யோகா வகுப்புகள்' : 'Choose Your Specialized Yoga Journey'}
          </h2>

          <p className="text-[#71716A] text-sm sm:text-base leading-relaxed">
            {lang === 'ta'
              ? 'அனைத்து வகுப்புகளும் Zoom நேரலையில் நிபுணர்களால் நடத்தப்படுகிறது. நேரடி உடல் திருத்தங்கள் மற்றும் வாட்ஸ்அப் வழிகாட்டல்.'
              : 'Every class is conducted live with real-time video feedback, guided breath cues, and accessible recordings.'}
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="space-y-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start sm:justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#5A5A40] text-white shadow-md shadow-[#5A5A40]/20'
                    : 'bg-white text-[#2D2D2A] hover:bg-[#F5F5F0] border border-[#E5E5DF]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sub-Filters & Search */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-4xl mx-auto pt-2">
            
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#71716A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={lang === 'ta' ? 'வகுப்பை தேடவும்...' : 'Search classes, back pain, weight loss...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-white border border-[#E5E5DF] focus:outline-none focus:ring-2 focus:ring-[#5A5A40]"
              />
            </div>

            {/* Level Quick Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <span className="text-xs text-[#71716A] font-medium flex items-center gap-1">
                <Filter className="w-3 h-3 text-[#71716A]" />
                Level:
              </span>
              {levels.map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setSelectedLevel(lvl.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                    selectedLevel === lvl.id
                      ? 'bg-[#2D2D2A] text-white'
                      : 'bg-white text-[#2D2D2A] border border-[#E5E5DF] hover:bg-[#F5F5F0]'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Classes Grid */}
        {filteredClasses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredClasses.map((yogaClass) => (
              <ClassCard
                key={yogaClass.id}
                yogaClass={yogaClass}
                lang={lang}
                onEnroll={onEnrollClass}
                onBookTrial={onBookTrialClass}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-[32px] border border-[#E5E5DF] p-8 max-w-lg mx-auto">
            <p className="text-[#71716A] text-sm font-medium">
              {lang === 'ta' ? 'வகுப்புகள் எதுவும் கிடைக்கவில்லை.' : 'No classes matching your filter.'}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLevel('all');
                setSearchQuery('');
              }}
              className="mt-3 text-xs font-semibold text-[#5A5A40] hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Help / Custom Batch Box */}
        <div className="bg-[#5A5A40] rounded-[32px] p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl shadow-[#5A5A40]/10">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-xs text-[#D4A373] font-medium tracking-[0.2em] uppercase">
              {lang === 'ta' ? 'தனிப்பயன் ஆலோசனை & தனிநபர் வகுப்பு' : 'Need Guidance or 1-on-1 Personal Class?'}
            </span>
            <h3 className="font-serif-display text-xl sm:text-2xl font-medium">
              {lang === 'ta' ? 'எந்த வகுப்பு உங்களுக்கு சரியானது என்று தெரியவில்லையா?' : 'Not sure which class fits your health goals?'}
            </h3>
            <p className="text-xs sm:text-sm text-stone-200 max-w-xl">
              {lang === 'ta' 
                ? 'எங்கள் யோகா மருத்துவர் மற்றும் ஆச்சார்யாவிடம் வாட்ஸ்அப்பில் நேரடியாக பேசி இலவச ஆலோசனை பெறுங்கள்.'
                : 'Chat directly with our lead Yoga Physician on WhatsApp for a quick 5-minute personalized recommendation.'}
            </p>
          </div>

          <button
            onClick={() => openWhatsApp(
              lang === 'ta' 
                ? 'வணக்கம்! எனக்கு எந்த யோகா வகுப்பு ஏற்றது என்று ஆலோசனை பெற விரும்புகிறேன்.' 
                : 'Namaste! I would like free consultation on which yoga batch suits my health condition.'
            )}
            className="shrink-0 px-6 py-3.5 rounded-full bg-white hover:bg-[#F5F5F0] text-[#2D2D2A] font-medium text-xs sm:text-sm flex items-center gap-2 shadow-md transition transform hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366] fill-[#25D366]" />
            <span>{lang === 'ta' ? 'வாட்ஸ்அப் இலவச ஆலோசனை' : 'WhatsApp Free Consultation'}</span>
          </button>
        </div>

      </div>
    </section>
  );
};
