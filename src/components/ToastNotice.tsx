import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface ToastNoticeProps {
  message: string | null;
  onClose: () => void;
}

export function ToastNotice({ message, onClose }: ToastNoticeProps) {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => {
      onClose();
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[460px]"
    >
      <div className="bg-[#2D312E] text-[#FAF8F5] rounded-2xl px-4 py-3.5 shadow-lg border border-white/10 flex items-start gap-3">
        <MessageCircle
          className="w-[18px] h-[18px] text-[#A8C2AA] shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="flex-1 text-[13.5px] leading-[1.55] text-[#FAF8F5]">
          {message}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="알림 닫기"
          className="min-w-[32px] min-h-[32px] -mr-1 -mt-1 flex items-center justify-center rounded-lg text-[#FAF8F5]/70 hover:text-[#FAF8F5] hover:bg-white/10 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8C2AA] cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
