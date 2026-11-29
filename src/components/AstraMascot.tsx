import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface AstraMascotProps {
  mood?: 'happy' | 'thinking' | 'encouraging';
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
}

export const AstraMascot: React.FC<AstraMascotProps> = ({
  mood = 'encouraging',
  message = "Ready to forge your career proof of work!",
  size = 'md',
  interactive = true
}) => {
  const [currentTipIndex, setCurrentTipIndex] = useState(0);

  const tips = [
    "Tip: Employers value 1 verified project with architecture defense over 10 tutorial clones.",
    "Did you know? Real software engineers spend more time debugging and reading code than typing syntax.",
    "Pro-tip: Focus on demonstrating understanding first. Algorithms are tools to solve real problems.",
    "Scam alert: Legitimate employers never ask students to pay upfront training or registration fees.",
    "Remember: Your college tier does not define your destiny. Verifiable proof of work levels the field."
  ];

  const handleNextTip = () => {
    if (interactive) {
      setCurrentTipIndex((prev) => (prev + 1) % tips.length);
    }
  };

  const expressions = {
    happy: '^ ‿ ^',
    thinking: '• ‿ •',
    encouraging: '✦ ‿ ✦'
  };

  const dimensions = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  };

  return (
    <div className="flex items-center gap-3">
      {/* Floating Retro CRT Companion (Codédex-inspired Desktop Monitor + Fantasy Gem) */}
      <div
        onClick={handleNextTip}
        className={`relative ${dimensions[size]} cursor-pointer group flex-shrink-0 select-none animate-float`}
        title="Astra — Your Celestial AI Career Guide (Click for insight)"
      >
        {/* Orbital Energy Aura */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyan-500/30 via-indigo-500/20 to-amber-400/30 blur-md group-hover:scale-110 transition-transform" />

        {/* Retro Flower / Crystal Antenna Topper (Codédex homage) */}
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
          <div className="relative w-4 h-4 flex items-center justify-center">
            {/* Pink 5-petal pixel blossom */}
            <div className="absolute w-3 h-3 rounded-full bg-pink-400/90 shadow-[0_0_8px_#f472b6]" />
            <div className="relative w-1.5 h-1.5 rounded-full bg-amber-300" />
          </div>
        </div>

        {/* CRT Monitor Chassis with 3D Bevel */}
        <div className="relative w-full h-full rounded-2xl bg-gradient-to-b from-[#222f46] via-[#152033] to-[#0c1424] border-2 border-cyan-400/60 p-1.5 shadow-[0_6px_20px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.3)] flex flex-col items-center justify-between group-hover:border-amber-300 transition-colors">
          {/* CRT Curved Screen */}
          <div className="w-full h-full rounded-xl bg-[#050b15] border border-cyan-500/40 flex items-center justify-center shadow-inner overflow-hidden relative">
            {/* Scanlines Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.08)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

            {/* Retro Pixel Face */}
            <span className="font-pixel text-xs sm:text-sm font-bold text-cyan-300 tracking-wider select-none z-10 drop-shadow-[0_0_6px_rgba(56,189,248,0.8)]">
              {expressions[mood]}
            </span>
          </div>

          {/* CRT Monitor Bottom Chin with Power LED & Floppy Slot */}
          <div className="w-full flex items-center justify-between px-1.5 pt-0.5">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <div className="w-1 h-1 rounded-full bg-cyan-400" />
            </div>
            {/* Floppy Slot line */}
            <div className="w-4 h-0.5 rounded-full bg-slate-600" />
          </div>
        </div>
      </div>

      {/* Dynamic Speech Bubble */}
      {message && (
        <div
          onClick={handleNextTip}
          className="relative px-4 py-2.5 rounded-2xl bg-[#0c1424] border border-cyan-500/40 text-xs text-slate-200 shadow-xl max-w-xs cursor-pointer hover:border-amber-400/60 transition-colors"
        >
          {/* Pointer Tail */}
          <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-3 h-3 bg-[#0c1424] border-l border-b border-cyan-500/40 rotate-45" />
          <div className="flex items-center gap-1.5 font-pixel text-[11px] text-amber-400 font-bold uppercase mb-0.5">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>ASTRA NAVIGATOR</span>
            <span className="text-[9px] font-mono text-cyan-400 ml-auto">Click tip</span>
          </div>
          <p className="leading-snug text-slate-300 text-[11px]">
            {tips[currentTipIndex]}
          </p>
        </div>
      )}
    </div>
  );
};
