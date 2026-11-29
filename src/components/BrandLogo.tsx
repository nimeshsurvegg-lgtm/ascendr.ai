import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  variant?: 'crest' | 'coin';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showSubtitle = true, variant = 'crest' }) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div className="flex items-center gap-3 group select-none">
      {/* Ornate Fantasy-Arcane Guild Crest OR Codédex Golden Coin */}
      {variant === 'coin' ? (
        <div className={`relative ${iconSizes[size]} flex items-center justify-center flex-shrink-0 animate-float`}>
          <div className="absolute inset-0 rounded-full bg-amber-400 blur-sm opacity-60" />
          <div className="relative w-full h-full rounded-full bg-gradient-to-b from-[#fef08a] via-[#facc15] to-[#ca8a04] border-2 border-[#a16207] flex items-center justify-center shadow-[0_2px_8px_rgba(202,138,4,0.6)]">
            <span className="font-pixel text-xs font-black text-[#713f12]">★</span>
          </div>
        </div>
      ) : (
        <div className={`relative ${iconSizes[size]} flex items-center justify-center flex-shrink-0 animate-float`}>
          {/* Ambient Gold/Cyan Underglow */}
          <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-500/40 via-amber-500/30 to-indigo-500/40 rounded-2xl blur-[8px] opacity-70 group-hover:opacity-100 transition-opacity" />

          {/* Heraldic Shield Crest Frame */}
          <div className="relative w-full h-full rounded-xl bg-gradient-to-b from-[#162136] via-[#0d1526] to-[#070b14] border-2 border-amber-400/60 p-1 flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.4)] group-hover:border-amber-300 transition-colors">
            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
              {/* Outer Heraldic Shield */}
              <path
                d="M16 2L28 7V16C28 23 22 28.5 16 30.5C10 28.5 4 23 4 16V7L16 2Z"
                fill="url(#shieldGrad)"
                stroke="url(#goldRim)"
                strokeWidth="1.5"
              />
              {/* Inner Gem Facet */}
              <path
                d="M16 6L23 11L16 24L9 11L16 6Z"
                fill="url(#sapphireCore)"
                stroke="#38bdf8"
                strokeWidth="0.8"
              />
              {/* Golden Star Core */}
              <path
                d="M16 9L18 13.5L22 14.5L18.8 17.5L19.8 22L16 19.5L12.2 22L13.2 17.5L10 14.5L14 13.5L16 9Z"
                fill="url(#starGold)"
                opacity="0.9"
              />
              {/* Top Sapphire Crystal Topper (Boot.dev style) */}
              <circle cx="16" cy="4" r="1.5" fill="#38bdf8" stroke="#ffffff" strokeWidth="0.5" />

              <defs>
                <linearGradient id="shieldGrad" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0f1b30" />
                  <stop offset="0.5" stopColor="#080e1a" />
                  <stop offset="1" stopColor="#03060c" />
                </linearGradient>
                <linearGradient id="goldRim" x1="4" y1="2" x2="28" y2="30.5" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fef08a" />
                  <stop offset="0.4" stopColor="#f59e0b" />
                  <stop offset="0.8" stopColor="#d97706" />
                  <stop offset="1" stopColor="#78350f" />
                </linearGradient>
                <linearGradient id="sapphireCore" x1="9" y1="6" x2="23" y2="24" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#0284c7" />
                  <stop offset="0.5" stopColor="#0369a1" />
                  <stop offset="1" stopColor="#0c4a6e" />
                </linearGradient>
                <linearGradient id="starGold" x1="10" y1="9" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fffbeb" />
                  <stop offset="0.5" stopColor="#fbbf24" />
                  <stop offset="1" stopColor="#d97706" />
                </linearGradient>
              </defs>
            </svg>

            {/* Sparkle Pixel Accent */}
            <div className="absolute -top-1 -right-1 w-2 h-2 rotate-45 bg-amber-300 shadow-[0_0_6px_#fbbf24]" />
          </div>
        </div>
      )}

      {/* Brand Wordmark (Cinzel Regal Serif + Pixel Badge) */}
      <div>
        <div className="flex items-center gap-2">
          <span className={`font-display font-black tracking-wider text-white ${textSizes[size]} drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]`}>
            ASCENDR<span className="text-cyan-400 font-sans font-bold">.AI</span>
          </span>
          <span className="font-pixel text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-sm uppercase">
            CAREER OS
          </span>
        </div>
        {showSubtitle && (
          <p className="text-[10px] font-mono text-slate-400 tracking-wider">
            Autonomous Student Career Odyssey
          </p>
        )}
      </div>
    </div>
  );
};
