import { KeyboardEvent, PointerEvent, useRef, useState } from 'react';
import { CounselingProgram } from '../data/counselingData';

interface ProgramFlipCardProps {
  program: CounselingProgram;
}

function CardArtwork({
  src,
  alt,
  fallbackTitle,
}: {
  src: string;
  alt: string;
  fallbackTitle: string;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF8F5] border border-[#EFE9DF]">
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center px-4 text-center bg-gradient-to-br from-[#FAF8F5] via-[#F3EFEA] to-[#E8E2D7] text-[#5C635E]"
          role="img"
          aria-label={fallbackTitle}
        >
          <svg
            className="w-8 h-8 mb-1.5 text-[#5F7A61]/70"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 19.5h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z"
            />
          </svg>
          <span className="text-xs font-medium">{fallbackTitle}</span>
        </div>
      )}
    </div>
  );
}

export function ProgramFlipCard({ program }: ProgramFlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const lastPointerTypeRef = useRef<string>('');

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    lastPointerTypeRef.current = event.pointerType;
  };

  const handlePointerEnter = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') {
      setIsFlipped(true);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') {
      setIsFlipped(false);
    }
  };

  const handleClick = () => {
    const pointerType = lastPointerTypeRef.current;
    lastPointerTypeRef.current = '';

    // 모바일(터치) 또는 키보드 클릭 시 앞/뒷면 토글 (데스크톱 마우스는 hover 유지)
    if (pointerType !== 'mouse') {
      setIsFlipped((prev) => !prev);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${program.title} 안내 카드, 자세한 시간과 가격 보기`}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="flip-perspective cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] rounded-2xl"
    >
      <div className={`flip-inner grid ${isFlipped ? 'is-flipped' : ''}`}>
        {/* 앞면: 큰 연필스케치 그림 + 메뉴명 + 한줄설명 */}
        <div className="flip-face flip-front col-start-1 row-start-1 bg-white rounded-2xl border border-[#EAE4DB] p-5 flex flex-col justify-between">
          <div>
            <CardArtwork
              src={program.sketchImageUrl}
              alt={program.sketchImageAlt}
              fallbackTitle={`${program.title} 스케치`}
            />

            <h3 className="mt-4 text-[17px] font-semibold text-[#2D312E] leading-snug">
              {program.title}
            </h3>
            <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#5C635E]">
              {program.description}
            </p>
          </div>
        </div>

        {/* 뒷면: 메뉴명 + 연필스케치와 동일한 수채화 그림 + 시간 + 가격 */}
        <div className="flip-face flip-back col-start-1 row-start-1 bg-white rounded-2xl border border-[#EAE4DB] p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-[17px] font-semibold text-[#2D312E] leading-snug">
              {program.title}
            </h3>

            <div className="mt-3">
              <CardArtwork
                src={program.watercolorImageUrl}
                alt={program.watercolorImageAlt}
                fallbackTitle={`${program.title} 수채화`}
              />
            </div>
          </div>

          <div className="mt-4 pt-3.5 border-t border-[#F0ECE4] flex items-center justify-between gap-4 text-[14.5px]">
            <span className="text-[#5C635E] tabular-nums">
              {program.duration}
            </span>
            <span className="font-semibold text-[#2D312E] tabular-nums">
              {program.price}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
