import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { STUDIO_CONFIG } from '../data/counselingData';

const DEFAULT_VOLUME = 50;

export function AudioPlayerBar() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const lastVolumeRef = useRef<number>(DEFAULT_VOLUME);

  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState<number>(DEFAULT_VOLUME);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME / 100;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);
    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    // 브라우저 정책상 허용되는 경우 페이지 진입 시 자동 재생 시도
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, []);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (audio.paused) {
      try {
        if (volume === 0) {
          const restored = lastVolumeRef.current > 0 ? lastVolumeRef.current : DEFAULT_VOLUME;
          setVolume(restored);
          audio.volume = restored / 100;
        }
        await audio.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Math.min(100, Math.max(0, Number(event.target.value)));
    setVolume(nextVolume);
    if (nextVolume > 0) {
      lastVolumeRef.current = nextVolume;
    }

    const audio = audioRef.current;
    if (audio) {
      audio.volume = nextVolume / 100;
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (volume > 0) {
      lastVolumeRef.current = volume;
      setVolume(0);
      if (audio) {
        audio.volume = 0;
      }
    } else {
      const restored = lastVolumeRef.current > 0 ? lastVolumeRef.current : DEFAULT_VOLUME;
      setVolume(restored);
      if (audio) {
        audio.volume = restored / 100;
      }
    }
  };

  return (
    <div
      className="mt-3 rounded-xl bg-[#F3EFEA] border border-[#E6DFD5] px-3.5 py-2.5 flex items-center justify-between gap-3"
      role="region"
      aria-label="배경음악 재생 및 음량 조절"
    >
      <audio
        ref={audioRef}
        src={STUDIO_CONFIG.bgmUrl}
        loop
        preload="auto"
      />

      <button
        type="button"
        onClick={handleTogglePlay}
        disabled={hasError}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '배경음악 끄기' : '배경음악 켜기'}
        className={`min-h-[44px] px-3.5 py-2 rounded-lg text-[13.5px] font-medium inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EFEA] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          isPlaying
            ? 'bg-[#5F7A61] hover:bg-[#4A614C] text-white'
            : 'bg-white hover:bg-[#FAF8F5] text-[#2D312E] border border-[#DFD8CE]'
        }`}
      >
        {isPlaying ? (
          <svg
            className="w-4 h-4 shrink-0"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
          </svg>
        ) : (
          <svg
            className="w-4 h-4 shrink-0"
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M8 5.14v14l11-7-11-7z" />
          </svg>
        )}
        <span>{hasError ? '재생 불가' : isPlaying ? '음악 끄기' : '음악 켜기'}</span>
      </button>

      <div className="flex-1 min-w-0 flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={volume === 0 ? '음소거 해제' : '음소거'}
          className="min-h-[44px] min-w-[40px] flex items-center justify-center rounded-lg text-[#5C635E] hover:text-[#2D312E] hover:bg-[#EAE4DB]/70 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] cursor-pointer"
        >
          {volume === 0 ? (
            <svg
              className="w-[18px] h-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5L6 9H3v6h3l5 4V5zM22 9l-6 6M16 9l6 6"
              />
            </svg>
          ) : (
            <svg
              className="w-[18px] h-[18px]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11 5L6 9H3v6h3l5 4V5z"
              />
              {volume >= 50 ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.54 8.46a5 5 0 010 7.07"
                />
              )}
            </svg>
          )}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={volume}
          onChange={handleVolumeChange}
          aria-label="음량 조절"
          className="w-full min-w-[72px] h-2 rounded-full bg-[#DFD8CE] accent-[#5F7A61] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61]"
        />

        <span className="text-[12.5px] font-medium text-[#5C635E] tabular-nums w-9 text-right shrink-0">
          {volume}%
        </span>
      </div>
    </div>
  );
}
