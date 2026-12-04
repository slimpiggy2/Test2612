import { useEffect, useMemo, useState } from 'react';

interface TypingHeadlineProps {
  text: string;
  typingIntervalMs?: number;
  pauseDurationMs?: number;
  className?: string;
}

export function TypingHeadline({
  text,
  typingIntervalMs = 200,
  pauseDurationMs = 2000,
  className = '',
}: TypingHeadlineProps) {
  const chars = useMemo(() => Array.from(text), [text]);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const isComplete = charCount >= chars.length;
    const delay = isComplete ? pauseDurationMs : typingIntervalMs;

    const timerId = window.setTimeout(() => {
      setCharCount((prev) => (prev >= chars.length ? 0 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [charCount, chars.length, typingIntervalMs, pauseDurationMs]);

  const visibleText = chars.slice(0, charCount).join('');

  return (
    <h1 aria-label={text} className={className}>
      <span className="grid w-full text-center">
        {/* 전체 문구 높이 고정용 기준 레이어 (아래 콘텐츠 밀림 방지) */}
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 invisible select-none pointer-events-none"
        >
          {text}
          <span className="inline-block ml-[1px] font-light">|</span>
        </span>

        {/* 한 글자씩 타이핑되는 표시 레이어 */}
        <span aria-hidden="true" className="col-start-1 row-start-1">
          {visibleText}
          <span className="inline-block ml-[1px] font-light text-[#5F7A61] animate-cursor-blink">
            |
          </span>
        </span>
      </span>
    </h1>
  );
}
