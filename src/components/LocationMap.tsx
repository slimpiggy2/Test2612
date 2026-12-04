import { ExternalLink, MapPin } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/counselingData';

const OSM_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=126.9746%2C37.3748%2C126.9866%2C37.3833&layer=mapnik&marker=37.3790506%2C126.9806232';

export function LocationMap() {
  return (
    <div className="mt-4 rounded-2xl overflow-hidden border border-[#E6DFD5] bg-white">
      <div className="relative w-full aspect-[16/10] bg-[#F3EFEA]">
        <iframe
          src={OSM_EMBED_URL}
          title="해온상담실 위치 지도 - 계원예술대학교 평생교육원"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0 block"
        />
      </div>

      <div className="px-4 py-3 border-t border-[#ECE7DF] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 text-[13px] text-[#5C635E] min-w-0">
          <MapPin className="w-4 h-4 text-[#5F7A61] shrink-0" aria-hidden="true" />
          <span className="truncate">계원예술대학교 평생교육원</span>
        </div>

        <a
          href={STUDIO_CONFIG.naverMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#F3EFEA] hover:bg-[#EAE4DB] text-[#2D312E] text-[13px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A61]"
        >
          <span>네이버 지도에서 보기</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#5C635E]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
