import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';
import { BREATHING_EXERCISES } from '../data/yogaData';
import { Wind, Play, Square, RefreshCw, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface BreathingWidgetProps {
  lang: Language;
}

type BreathPhase = 'Inhale' | 'Hold (In)' | 'Exhale' | 'Hold (Out)';

export const BreathingWidget: React.FC<BreathingWidgetProps> = ({ lang }) => {
  const [selectedExerciseIndex, setSelectedExerciseIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<BreathPhase>('Inhale');
  const [phaseSecondsLeft, setPhaseSecondsLeft] = useState(4);
  const [totalCyclesCompleted, setTotalCyclesCompleted] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const activeExercise = BREATHING_EXERCISES[selectedExerciseIndex];
  const audioContextRef = useRef<AudioContext | null>(null);

  // Play gentle bell sound on phase shift
  const playChime = (freq = 440) => {
    if (!soundEnabled) return;
    try {
      if (!audioContextRef.current) {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch {
      // Audio context might be restricted
    }
  };

  useEffect(() => {
    let timer: any = null;

    if (isActive) {
      timer = setInterval(() => {
        setPhaseSecondsLeft((prev) => {
          if (prev > 1) {
            return prev - 1;
          }

          // Advance Phase
          if (currentPhase === 'Inhale') {
            if (activeExercise.holdIn > 0) {
              setCurrentPhase('Hold (In)');
              playChime(520);
              return activeExercise.holdIn;
            } else {
              setCurrentPhase('Exhale');
              playChime(380);
              return activeExercise.exhale;
            }
          } else if (currentPhase === 'Hold (In)') {
            setCurrentPhase('Exhale');
            playChime(380);
            return activeExercise.exhale;
          } else if (currentPhase === 'Exhale') {
            if (activeExercise.holdOut > 0) {
              setCurrentPhase('Hold (Out)');
              playChime(330);
              return activeExercise.holdOut;
            } else {
              setCurrentPhase('Inhale');
              setTotalCyclesCompleted((c) => c + 1);
              playChime(440);
              return activeExercise.inhale;
            }
          } else {
            // Hold Out -> Inhale
            setCurrentPhase('Inhale');
            setTotalCyclesCompleted((c) => c + 1);
            playChime(440);
            return activeExercise.inhale;
          }
        });
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isActive, currentPhase, activeExercise, soundEnabled]);

  const handleStartStop = () => {
    if (!isActive) {
      setCurrentPhase('Inhale');
      setPhaseSecondsLeft(activeExercise.inhale);
      setIsActive(true);
      playChime(440);
    } else {
      setIsActive(false);
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setCurrentPhase('Inhale');
    setPhaseSecondsLeft(activeExercise.inhale);
    setTotalCyclesCompleted(0);
  };

  // Visual scale calculation
  const getCircleScale = () => {
    if (!isActive) return 1;
    if (currentPhase === 'Inhale') return 1.35;
    if (currentPhase === 'Hold (In)') return 1.35;
    if (currentPhase === 'Exhale') return 0.85;
    return 0.85;
  };

  const getPhaseTamil = (phase: BreathPhase) => {
    switch (phase) {
      case 'Inhale': return 'மூச்சை உள்ளிழுக்கவும்';
      case 'Hold (In)': return 'மூச்சை அடக்கவும் (கும்பகம்)';
      case 'Exhale': return 'மூச்சை மெதுவாக வெளியிடவும்';
      case 'Hold (Out)': return 'வெளி நிறுத்தம் (சூன்யகம்)';
    }
  };

  return (
    <section id="breathing" className="py-16 md:py-24 bg-[#ECECE6]/40 border-t border-[#E5E5DF]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-xs font-medium uppercase tracking-[0.2em]">
            <Wind className="w-3.5 h-3.5 text-[#D4A373]" />
            <span>{lang === 'ta' ? 'ஆன்லைன் பிராணாயாம அறை' : 'Interactive Mindful Pranayama Room'}</span>
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl font-normal text-[#2D2D2A]">
            {lang === 'ta' ? '1 நிமிட மன அமைதி & சுவாச பயிற்சி' : 'Experience 1-Minute Yogic Breath Calming'}
          </h2>

          <p className="text-[#71716A] text-xs sm:text-sm">
            {lang === 'ta'
              ? 'ஆன்லைன் வகுப்புகளில் கற்றுக்கொடுக்கப்படும் பிராணாயாமத்தின் மாதிரி பயிற்சி. திரையை பார்த்து மூச்சை சமநிலைப்படுத்துங்கள்.'
              : 'Try a sample breathwork session practiced in our daily live classes to reset your nervous system.'}
          </p>
        </div>

        {/* Breathing Studio Card */}
        <div className="bg-[#2D2D2A] text-white rounded-[32px] p-6 sm:p-10 shadow-2xl border border-[#3E3E3A] relative overflow-hidden">
          
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Exercise Selector Tabs */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-2 pb-8 border-b border-stone-700/60">
            {BREATHING_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                onClick={() => {
                  setSelectedExerciseIndex(idx);
                  setIsActive(false);
                  setCurrentPhase('Inhale');
                  setPhaseSecondsLeft(ex.inhale);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                  selectedExerciseIndex === idx
                    ? 'bg-[#5A5A40] text-white shadow-md shadow-[#5A5A40]/30'
                    : 'bg-stone-800/80 text-stone-300 hover:bg-stone-700 border border-stone-700'
                }`}
              >
                {lang === 'ta' ? ex.tamilName : ex.name}
              </button>
            ))}
          </div>

          {/* Core Interactive Visual Area */}
          <div className="relative z-10 py-10 flex flex-col items-center justify-center min-h-[300px]">
            
            {/* Animated Expanding Breathing Ring */}
            <div className="relative flex items-center justify-center">
              
              {/* Outer Glow Halo */}
              <div 
                className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#5A5A40]/25 absolute blur-xl transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${getCircleScale() * 1.2})` }}
              />

              {/* Pulsing Animated Circle */}
              <div
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-[#D4A373]/40 bg-gradient-to-tr from-[#1E1E1C] via-[#3E3E3A] to-[#5A5A40] flex flex-col items-center justify-center text-center p-4 shadow-2xl transition-transform duration-1000 ease-in-out"
                style={{ transform: `scale(${getCircleScale()})` }}
              >
                <span className="text-[11px] text-[#D4A373] font-medium uppercase tracking-[0.15em] mb-1">
                  {lang === 'ta' ? getPhaseTamil(currentPhase) : currentPhase}
                </span>

                <span className="font-serif-display text-4xl sm:text-5xl font-light text-white tracking-tight">
                  {isActive ? phaseSecondsLeft : activeExercise.inhale}s
                </span>

                <span className="text-[10px] text-stone-300 mt-1">
                  {isActive ? `Cycle #${totalCyclesCompleted + 1}` : 'Press Start'}
                </span>
              </div>
            </div>

            {/* Subtitle Description of Active Exercise */}
            <p className="text-center text-xs text-stone-300 mt-6 max-w-md">
              {lang === 'ta' ? activeExercise.tamilDescription : activeExercise.description}
            </p>

            {/* Pattern Numbers Pill */}
            <div className="mt-3 flex items-center gap-2 text-xs font-mono text-[#D4A373] bg-stone-800/80 px-4 py-1.5 rounded-full border border-stone-700">
              <span>Inhale: {activeExercise.inhale}s</span>
              {activeExercise.holdIn > 0 && <span>• Hold: {activeExercise.holdIn}s</span>}
              <span>• Exhale: {activeExercise.exhale}s</span>
              {activeExercise.holdOut > 0 && <span>• Hold: {activeExercise.holdOut}s</span>}
            </div>

          </div>

          {/* Controls Bottom Bar */}
          <div className="relative z-10 pt-6 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
            
            {/* Audio Bell Mute Toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="px-3 py-2 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium flex items-center gap-1.5 border border-stone-700 transition"
              title="Toggle Bell Chimes"
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-[#D4A373]" /> : <VolumeX className="w-3.5 h-3.5 text-stone-400" />}
              <span>{soundEnabled ? 'Chime Sound ON' : 'Muted'}</span>
            </button>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleReset}
                className="p-2.5 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 border border-stone-700 transition"
                title="Reset Timer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              <button
                onClick={handleStartStop}
                className={`px-6 py-2.5 rounded-full font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg transition transform hover:scale-105 ${
                  isActive
                    ? 'bg-rose-700 hover:bg-rose-800 text-white'
                    : 'bg-[#5A5A40] hover:opacity-90 text-white'
                }`}
              >
                {isActive ? <Square className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white" />}
                <span>{isActive ? (lang === 'ta' ? 'நிறுத்துக' : 'Pause Breath') : (lang === 'ta' ? 'சுவாசத்தை தொடங்குக' : 'Start Guided Breath')}</span>
              </button>
            </div>

            {/* Cycles Completed Badge */}
            <div className="text-right text-xs text-stone-400">
              <span className="block text-stone-500">Cycles Finished</span>
              <strong className="text-[#D4A373] text-sm">{totalCyclesCompleted}</strong>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
