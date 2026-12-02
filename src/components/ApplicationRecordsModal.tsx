import { Download, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  buildApplicationCsv,
  clearApplicationRecords,
  CounselingApplicationRecord,
} from '../lib/applicationSheetStore';

interface ApplicationRecordsModalProps {
  isOpen: boolean;
  records: CounselingApplicationRecord[];
  onClose: () => void;
  onRecordsChange: () => void;
}

export function ApplicationRecordsModal({
  isOpen,
  records,
  onClose,
  onRecordsChange,
}: ApplicationRecordsModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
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
  }, [isOpen, onClose]);

  const handleDownloadCsv = () => {
    const csv = buildApplicationCsv(records);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = '해온상담실_상담신청서.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    clearApplicationRecords();
    onRecordsChange();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2D312E]/45 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="records-modal-title"
    >
      <div
        className="w-full max-w-[600px] max-h-[88vh] overflow-y-auto bg-[#FAF8F5] rounded-t-3xl sm:rounded-2xl border border-[#E6DFD5] shadow-xl p-5 sm:p-6 text-left"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="w-10 h-1 bg-[#D8D0C5] rounded-full mx-auto mb-4 sm:hidden"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EAE4DB]">
          <div>
            <h2
              id="records-modal-title"
              className="font-serif-editorial text-[19px] font-bold text-[#2D312E]"
            >
              상담 신청서 양식 기록
            </h2>
            <p className="mt-0.5 text-[13px] text-[#5C635E]">
              이름, 전화번호, 내용 형식으로 기록된 신청 내역입니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="기록 창 닫기"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-[#5C635E] hover:text-[#2D312E] hover:bg-[#F3EFEA] transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {records.length === 0 ? (
          <div className="py-10 text-center text-[14px] text-[#5C635E]">
            아직 기록된 상담 신청 내역이 없습니다.
          </div>
        ) : (
          <>
            <div className="mt-4 overflow-x-auto bg-white rounded-2xl border border-[#EAE4DB]">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead>
                  <tr className="border-b border-[#EAE4DB] bg-[#F3EFEA]/70 text-[#2D312E]">
                    <th className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                      이름
                    </th>
                    <th className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                      전화번호
                    </th>
                    <th className="py-2.5 px-3.5 font-semibold">내용</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {records.map((record) => (
                    <tr key={record.id} className="align-top">
                      <td className="py-3 px-3.5 font-medium text-[#2D312E] whitespace-nowrap">
                        {record.name}
                      </td>
                      <td className="py-3 px-3.5 text-[#5C635E] tabular-nums whitespace-nowrap">
                        {record.phone}
                      </td>
                      <td className="py-3 px-3.5 text-[#2D312E] leading-relaxed whitespace-pre-wrap min-w-[160px]">
                        {record.content}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={handleClear}
                className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DED7CC] bg-white hover:bg-[#F3EFEA] text-[13px] font-medium text-[#5C635E] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>기록 비우기</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadCsv}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#5F7A61] hover:bg-[#4A614C] text-white text-[13.5px] font-medium flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>CSV 다운로드 (구글 시트용)</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
