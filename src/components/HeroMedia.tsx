import { useState } from 'react';
import { STUDIO_CONFIG } from '../data/counselingData';

export function HeroMedia() {
  const [hasImageError, setHasImageError] = useState(false);
  const hasImage = Boolean(STUDIO_CONFIG.heroImageUrl.trim()) && !hasImageError;

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F3EFEA] border border-[#E6DFD5]">
      {hasImage ? (
        <img
          src={STUDIO_CONFIG.heroImageUrl}
          alt={STUDIO_CONFIG.heroImageAlt}
          referrerPolicy="no-referrer"
          onError={() => setHasImageError(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[#F3EFEA] via-[#EFE9DF] to-[#E6DFD3]"
          role="img"
          aria-label={STUDIO_CONFIG.heroPlaceholderText}
        >
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mb-3 text-[#5F7A61]/70"
          >
            <rect
              x="6"
              y="10"
              width="44"
              height="36"
              rx="6"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M12 38L22 27.5C23.2 26.2 25.2 26.2 26.4 27.5L32.5 34L36.8 29.8C38 28.6 39.9 28.6 41.1 29.8L45 33.8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="36.5" cy="20.5" r="3" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <p className="text-sm sm:text-[15px] font-medium text-[#5C635E] tracking-tight">
            {STUDIO_CONFIG.heroPlaceholderText}
          </p>
        </div>
      )}
    </div>
  );
}
