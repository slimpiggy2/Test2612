import { CheckCircle2, FileSpreadsheet, Loader2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { saveApplicationRecord } from '../lib/applicationSheetStore';

interface CounselingApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRecordSaved?: () => void;
  onOpenRecords?: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  content: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  content?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  content: '',
};

export function CounselingApplicationModal({
  isOpen,
  onClose,
  onRecordSaved,
  onOpenRecords,
}: CounselingApplicationModalProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, isSubmitting, onClose]);

  const handleClose = () => {
    if (isSubmitting) return;
    setValues(INITIAL_VALUES);
    setErrors({});
    setIsSubmitted(false);
    onClose();
  };

  const validate = (target: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!target.name.trim()) {
      nextErrors.name = '이름(닉네임)을 입력해 주세요.';
    }

    const digitsOnly = target.phone.replace(/\D/g, '');
    if (!target.phone.trim()) {
      nextErrors.phone = '전화번호를 입력해 주세요.';
    } else if (digitsOnly.length < 9 || digitsOnly.length > 12) {
      nextErrors.phone = '올바른 전화번호 형식으로 입력해 주세요.';
    }

    if (!target.content.trim()) {
      nextErrors.content = '상담 내용을 입력해 주세요.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    setIsSubmitting(true);
    try {
      await saveApplicationRecord({
        name: values.name,
        phone: values.phone,
        content: values.content,
      });
      onRecordSaved?.();
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2D312E]/45 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="counseling-form-title"
    >
      <div
        className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-[#FAF8F5] rounded-t-3xl sm:rounded-2xl border border-[#E6DFD5] shadow-xl p-5 sm:p-6 text-left"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="w-10 h-1 bg-[#D8D0C5] rounded-full mx-auto mb-4 sm:hidden"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EAE4DB]">
          <div>
            <h2
              id="counseling-form-title"
              className="font-serif-editorial text-[19px] font-bold text-[#2D312E]"
            >
              상담 신청서
            </h2>
            <p className="mt-0.5 text-[13px] text-[#5C635E]">
              편안한 마음으로 이름, 전화번호, 내용을 작성해 주세요.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            aria-label="상담 신청서 닫기"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-[#5C635E] hover:text-[#2D312E] hover:bg-[#F3EFEA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] cursor-pointer disabled:opacity-50"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="py-6 text-center">
            <div className="w-12 h-12 rounded-full bg-[#5F7A61]/12 text-[#5F7A61] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-[18px] font-semibold text-[#2D312E]">
              상담문의접수완료
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[#5C635E]">
              입력하신 내용이 상담 신청서 양식에 정상적으로 기록되었습니다.
            </p>

            <dl className="mt-5 bg-white rounded-2xl border border-[#EAE4DB] p-4 text-left space-y-2.5 text-[14px]">
              <div>
                <dt className="text-[12.5px] font-medium text-[#5C635E]">
                  이름(닉네임)
                </dt>
                <dd className="mt-0.5 text-[#2D312E] font-medium">
                  {values.name}
                </dd>
              </div>
              <div className="pt-2.5 border-t border-[#F0ECE4]">
                <dt className="text-[12.5px] font-medium text-[#5C635E]">
                  전화번호
                </dt>
                <dd className="mt-0.5 text-[#2D312E] tabular-nums">
                  {values.phone}
                </dd>
              </div>
              <div className="pt-2.5 border-t border-[#F0ECE4]">
                <dt className="text-[12.5px] font-medium text-[#5C635E]">
                  내용
                </dt>
                <dd className="mt-0.5 text-[#2D312E] whitespace-pre-wrap leading-relaxed">
                  {values.content}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-col gap-2.5">
              {onOpenRecords && (
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onOpenRecords();
                  }}
                  className="w-full min-h-[46px] px-5 py-2.5 rounded-2xl bg-white border border-[#DED7CC] hover:bg-[#F3EFEA] text-[#2D312E] text-[14px] font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FileSpreadsheet
                    className="w-4 h-4 text-[#5F7A61]"
                    aria-hidden="true"
                  />
                  <span>기록된 상담 신청서 양식 보기</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleClose}
                className="w-full min-h-[50px] px-6 py-3 rounded-2xl bg-[#5F7A61] hover:bg-[#4A614C] active:scale-[0.99] text-white font-medium text-[15px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="application-name"
                className="block text-[14px] font-medium text-[#2D312E] mb-1.5"
              >
                이름(닉네임)
              </label>
              <input
                id="application-name"
                type="text"
                value={values.name}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, name: event.target.value }));
                  if (errors.name) {
                    setErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                placeholder="예: 김해온 또는 닉네임"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'error-name' : undefined}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-[#DED7CC] text-[15px] text-[#2D312E] placeholder:text-[#8E938E] focus:outline-none focus:border-[#5F7A61] focus:ring-2 focus:ring-[#5F7A61]/20 transition-colors"
              />
              {errors.name && (
                <p
                  id="error-name"
                  role="alert"
                  className="mt-1.5 text-[12.5px] text-[#9E473D]"
                >
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="application-phone"
                className="block text-[14px] font-medium text-[#2D312E] mb-1.5"
              >
                전화번호
              </label>
              <input
                id="application-phone"
                type="tel"
                inputMode="tel"
                value={values.phone}
                onChange={(event) => {
                  setValues((prev) => ({ ...prev, phone: event.target.value }));
                  if (errors.phone) {
                    setErrors((prev) => ({ ...prev, phone: undefined }));
                  }
                }}
                placeholder="예: 010-1234-5678"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
                className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-white border border-[#DED7CC] text-[15px] text-[#2D312E] placeholder:text-[#8E938E] tabular-nums focus:outline-none focus:border-[#5F7A61] focus:ring-2 focus:ring-[#5F7A61]/20 transition-colors"
              />
              {errors.phone && (
                <p
                  id="error-phone"
                  role="alert"
                  className="mt-1.5 text-[12.5px] text-[#9E473D]"
                >
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="application-content"
                className="block text-[14px] font-medium text-[#2D312E] mb-1.5"
              >
                내용
              </label>
              <textarea
                id="application-content"
                rows={4}
                value={values.content}
                onChange={(event) => {
                  setValues((prev) => ({
                    ...prev,
                    content: event.target.value,
                  }));
                  if (errors.content) {
                    setErrors((prev) => ({ ...prev, content: undefined }));
                  }
                }}
                placeholder="현재 고민이나 희망하시는 상담 프로그램, 편한 시간대 등을 자유롭게 적어주세요."
                aria-invalid={Boolean(errors.content)}
                aria-describedby={errors.content ? 'error-content' : undefined}
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#DED7CC] text-[15px] leading-relaxed text-[#2D312E] placeholder:text-[#8E938E] resize-y focus:outline-none focus:border-[#5F7A61] focus:ring-2 focus:ring-[#5F7A61]/20 transition-colors"
              />
              {errors.content && (
                <p
                  id="error-content"
                  role="alert"
                  className="mt-1.5 text-[12.5px] text-[#9E473D]"
                >
                  {errors.content}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[52px] px-6 py-3 rounded-2xl bg-[#5F7A61] hover:bg-[#4A614C] active:scale-[0.99] text-white font-medium text-[15px] flex items-center justify-center gap-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>접수 중...</span>
                  </>
                ) : (
                  <span>상담 신청서 작성 완료</span>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
