import { MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/counselingData';

interface KakaoCtaButtonProps {
  onUnavailableClick?: () => void;
  onClick?: () => void;
  label?: string;
}

export function KakaoCtaButton({
  onUnavailableClick,
  onClick,
  label = '카카오톡으로 상담 예약 문의하기',
}: KakaoCtaButtonProps) {
  const trimmedUrl = STUDIO_CONFIG.kakaoTalkUrl.trim();
  const isValidExternalUrl =
    trimmedUrl.startsWith('https://') || trimmedUrl.startsWith('http://');

  const baseClassName =
    'w-full min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#5F7A61] hover:bg-[#4A614C] active:scale-[0.99] text-white font-medium text-[15px] leading-none flex items-center justify-center gap-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] cursor-pointer';

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClassName}>
        <MessageCircle className="w-[19px] h-[19px] shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{label}</span>
      </button>
    );
  }

  if (isValidExternalUrl) {
    return (
      <a
        href={trimmedUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClassName}
      >
        <MessageCircle className="w-[19px] h-[19px] shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{label}</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onUnavailableClick}
      className={baseClassName}
    >
      <MessageCircle className="w-[19px] h-[19px] shrink-0" aria-hidden="true" />
      <span className="whitespace-nowrap">{label}</span>
    </button>
  );
}
