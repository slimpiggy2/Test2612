import { useCallback, useEffect, useState } from 'react';
import { ApplicationRecordsModal } from './components/ApplicationRecordsModal';
import { CounselingApplicationModal } from './components/CounselingApplicationModal';
import { FaqAccordion } from './components/FaqAccordion';
import { HeroMedia } from './components/HeroMedia';
import { KakaoCtaButton } from './components/KakaoCtaButton';
import { ToastNotice } from './components/ToastNotice';
import {
  COUNSELING_PROGRAMS,
  FAQ_ITEMS,
  STUDIO_CONFIG,
} from './data/counselingData';
import {
  CounselingApplicationRecord,
  getApplicationRecords,
} from './lib/applicationSheetStore';

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isRecordsOpen, setIsRecordsOpen] = useState(false);
  const [records, setRecords] = useState<CounselingApplicationRecord[]>(() =>
    getApplicationRecords(),
  );

  const refreshRecords = useCallback(() => {
    setRecords(getApplicationRecords());
  }, []);

  useEffect(() => {
    const origin = window.location.origin;
    const currentUrl = `${origin}${window.location.pathname}`;
    const ogImageUrl = `${origin}/src/assets/images/og_haeon_counseling_1796194166918.jpg`;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', currentUrl);
    }

    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      ogImage.setAttribute('content', ogImageUrl);
    }

    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) {
      twitterImage.setAttribute('content', ogImageUrl);
    }
  }, []);

  const handleUnavailableKakao = useCallback(() => {
    setToastMessage(STUDIO_CONFIG.kakaoUnavailableNotice);
  }, []);

  const handleOpenApplication = useCallback(() => {
    setIsApplicationOpen(true);
  }, []);

  const handleCloseApplication = useCallback(() => {
    setIsApplicationOpen(false);
  }, []);

  const handleCloseToast = useCallback(() => {
    setToastMessage(null);
  }, []);

  const handleHeaderInquiryClick = () => {
    const reservationSection = document.getElementById('reservation-cta');
    if (reservationSection) {
      reservationSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D312E] flex flex-col">
      {/* 상단 헤더 */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#EAE4DB]">
        <div className="mx-auto w-full max-w-[640px] px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="font-serif-editorial text-[19px] font-bold tracking-tight text-[#2D312E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] rounded-md"
          >
            {STUDIO_CONFIG.name}
          </a>

          <button
            type="button"
            onClick={handleHeaderInquiryClick}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#5F7A61] hover:bg-[#4A614C] active:scale-[0.98] text-white text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] cursor-pointer"
          >
            카톡 문의
          </button>
        </div>
      </header>

      {/* 메인 콘텐츠 (모바일 375px 최적화, PC 중앙 정렬 max-w-[640px]) */}
      <main
        id="top"
        className="flex-1 mx-auto w-full max-w-[640px] px-5 sm:px-8 pt-6 pb-12"
      >
        {/* 히어로 영역 */}
        <section aria-label="해온상담실 소개">
          <HeroMedia />

          <h1 className="mt-6 font-serif-editorial text-[21px] sm:text-[25px] leading-[1.52] tracking-[-0.015em] text-[#2D312E] font-normal whitespace-pre-line [text-wrap:balance]">
            {STUDIO_CONFIG.heroHeadline}
          </h1>

          <div className="mt-6">
            <KakaoCtaButton onUnavailableClick={handleUnavailableKakao} />
          </div>
        </section>

        {/* 본문 섹션 1: 상담 프로그램 안내 */}
        <section
          id="programs"
          aria-labelledby="programs-heading"
          className="mt-12"
        >
          <h2
            id="programs-heading"
            className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-[#2D312E]"
          >
            상담 프로그램 안내
          </h2>

          <div className="mt-4 flex flex-col gap-3.5">
            {COUNSELING_PROGRAMS.map((program) => (
              <article
                key={program.id}
                className="bg-white rounded-2xl border border-[#EAE4DB] p-5"
              >
                <h3 className="text-[16.5px] font-semibold text-[#2D312E] leading-snug">
                  {program.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#5C635E]">
                  {program.description}
                </p>

                <div className="mt-4 pt-3.5 border-t border-[#F0ECE4] flex items-center justify-between gap-4 text-[14px]">
                  <span className="text-[#5C635E] tabular-nums">
                    {program.duration}
                  </span>
                  <span className="font-semibold text-[#2D312E] tabular-nums">
                    {program.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 본문 섹션 2: 자주 묻는 질문 */}
        <section id="faq" aria-labelledby="faq-heading" className="mt-12">
          <h2
            id="faq-heading"
            className="text-[18px] sm:text-[20px] font-semibold tracking-tight text-[#2D312E]"
          >
            자주 묻는 질문
          </h2>

          <div className="mt-4">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </section>

        {/* 하단 CTA 영역 */}
        <section
          id="reservation-cta"
          aria-label="카카오톡 상담 예약 문의"
          className="mt-12"
        >
          <div className="rounded-2xl bg-[#F3EFEA] border border-[#E6DFD5] p-6 text-center">
            <p className="text-[15.5px] leading-[1.6] font-medium text-[#2D312E]">
              궁금한 점이 있으시다면 카카오톡으로 편하게 문의해 주세요.
            </p>
            <div className="mt-4">
              <KakaoCtaButton onClick={handleOpenApplication} />
            </div>
          </div>
        </section>

        {/* 푸터 영역 */}
        <footer className="mt-12 pt-8 border-t border-[#E6DFD5] text-[13.5px] text-[#5C635E]">
          <p className="font-serif-editorial text-[15px] font-bold text-[#2D312E]">
            {STUDIO_CONFIG.name}
          </p>

          <dl className="mt-3 space-y-1.5 leading-relaxed">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-[#5C635E] font-medium shrink-0">운영 시간</dt>
              <dd className="text-[#5C635E] tabular-nums">
                {STUDIO_CONFIG.hours}
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-[#5C635E] font-medium shrink-0">위치</dt>
              <dd className="text-[#5C635E]">{STUDIO_CONFIG.location}</dd>
            </div>
          </dl>

          <div className="mt-6 pt-4 border-t border-[#ECE7DF] flex items-center justify-between gap-4 text-[12.5px] text-[#7A807B]">
            <span>{STUDIO_CONFIG.footerNotice}</span>
            <button
              type="button"
              onClick={() => {
                refreshRecords();
                setIsRecordsOpen(true);
              }}
              className="text-[#5C635E] hover:text-[#2D312E] underline underline-offset-2 cursor-pointer"
            >
              신청서 양식 기록 ({records.length})
            </button>
          </div>
        </footer>
      </main>

      <CounselingApplicationModal
        isOpen={isApplicationOpen}
        onClose={handleCloseApplication}
        onRecordSaved={refreshRecords}
        onOpenRecords={() => {
          refreshRecords();
          setIsRecordsOpen(true);
        }}
      />
      <ApplicationRecordsModal
        isOpen={isRecordsOpen}
        records={records}
        onClose={() => setIsRecordsOpen(false)}
        onRecordsChange={refreshRecords}
      />
      <ToastNotice message={toastMessage} onClose={handleCloseToast} />
    </div>
  );
}
