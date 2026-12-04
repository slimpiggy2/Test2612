import { KeyboardEvent, PointerEvent, useCallback, useRef, useState } from 'react';
import { STUDIO_CONFIG } from '../data/counselingData';

export function HeroMedia() {
  const [split, setSplit] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [afterError, setAfterError] = useState(false);
  const [beforeError, setBeforeError] = useState(false);

  const frameRef = useRef<HTMLDivElement>(null);

  const clampSplit = (value: number) =>
    Math.min(100, Math.max(0, Math.round(value)));

  const updateFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setSplit(clampSplit(ratio));
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplit((prev) => clampSplit(prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplit((prev) => clampSplit(prev + 5));
    }
  };

  const hasAfterImage = Boolean(STUDIO_CONFIG.heroImageUrl.trim()) && !afterError;
  const hasBeforeImage =
    Boolean(STUDIO_CONFIG.heroBeforeImageUrl.trim()) && !beforeError;

  return (
    <div
      ref={frameRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#F3EFEA] border border-[#E6DFD5] select-none touch-none cursor-ew-resize"
    >
      {/* 배경: 상담후 (After) */}
      <div className="absolute inset-0 w-full h-full">
        {hasAfterImage ? (
          <img
            src={STUDIO_CONFIG.heroImageUrl}
            alt={STUDIO_CONFIG.heroImageAlt}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setAfterError(true)}
            className="w-full h-full object-cover pointer-events-none"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[#F3EFEA] via-[#E8E2D7] to-[#D9D1C3] text-[#5C635E]"
            role="img"
            aria-label="이미지를 불러오지 못했습니다"
          >
            <svg
              className="w-10 h-10 mb-2 text-[#5C635E]/70"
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
            <span className="text-sm font-medium">
              이미지를 불러오지 못했습니다
            </span>
          </div>
        )}
      </div>

      {/* 전경: 상담전 (Before) - clip-path(inset) */}
      <div
        className="absolute inset-0 w-full h-full will-change-[clip-path]"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
      >
        {hasBeforeImage ? (
          <img
            src={STUDIO_CONFIG.heroBeforeImageUrl}
            alt={STUDIO_CONFIG.heroBeforeImageAlt}
            referrerPolicy="no-referrer"
            draggable={false}
            onError={() => setBeforeError(true)}
            className="w-full h-full object-cover pointer-events-none"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[#EDE9E2] via-[#E2DDD4] to-[#D4CEC2] text-[#5C635E]"
            role="img"
            aria-label="이미지를 불러오지 못했습니다"
          >
            <svg
              className="w-10 h-10 mb-2 text-[#5C635E]/70"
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
            <span className="text-sm font-medium">
              이미지를 불러오지 못했습니다
            </span>
          </div>
        )}
      </div>

      {/* 프레임 오버레이 라벨 */}
      <span
        className={`absolute left-3.5 bottom-3.5 z-10 px-3 py-1 rounded-full text-xs font-semibold tracking-tight bg-[#2D312E]/75 text-white backdrop-blur-sm shadow-sm transition-opacity duration-150 pointer-events-none ${
          split < 15 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        상담전
      </span>
      <span
        className={`absolute right-3.5 bottom-3.5 z-10 px-3 py-1 rounded-full text-xs font-semibold tracking-tight bg-[#5F7A61]/90 text-white backdrop-blur-sm shadow-sm transition-opacity duration-150 pointer-events-none ${
          split > 85 ? 'opacity-0' : 'opacity-100'
        }`}
      >
        상담후
      </span>

      {/* 분할 경계선 & 중앙 원형 핸들 */}
      <div
        className="absolute top-0 bottom-0 z-20 -translate-x-1/2 pointer-events-none"
        style={{ left: `${split}%` }}
      >
        <div className="w-0.5 h-full bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)] mx-auto" />
        <button
          type="button"
          role="slider"
          aria-label="디자인과 실물 비교 조절"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={split}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border-2 border-[#5F7A61] text-[#5F7A61] shadow-lg flex items-center justify-center cursor-ew-resize hover:scale-105 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 7l-5 5 5 5M16 7l5 5-5 5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
