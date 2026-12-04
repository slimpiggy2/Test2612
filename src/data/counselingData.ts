export interface CounselingProgram {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  sketchImageUrl: string;
  sketchImageAlt: string;
  watercolorImageUrl: string;
  watercolorImageAlt: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STUDIO_CONFIG = {
  name: '해온상담실',
  // [입력 필요: 히어로 영역에 넣을 사진]
  // 실제 이미지 파일 경로(예: '/images/studio.jpg')를 입력하면 플레이스홀더 대신 사진이 표시됩니다.
  heroImageUrl: '/assets/aistudio/thumb_d_f910e0a8.jpg',
  heroImageAlt: '따스한 햇살이 비치는 푸른 들판과 나무 풍경',
  heroBeforeImageUrl: '/src/assets/images/hero_landscape_sketch_1796352914713.jpg',
  heroBeforeImageAlt: '따스한 햇살이 비치는 푸른 들판과 나무 풍경 연필 스케치',
  heroPlaceholderText: '해온상담실 사진 영역 (이미지 교체 가능)',
  bgmUrl: '/assets/aistudio/___________2_ab982d70.mp3',
  heroHeadline:
    '마음이 쉬어가는 조용한 대화의 시간,\n나에게 맞는 상담을 한눈에 확인해 보세요.',
  // [입력 필요: 실제 카카오톡 링크 URL]
  // 실제 오픈채팅 또는 카카오톡 채널 URL(예: 'https://pf.kakao.com/...')을 입력하면 새 창으로 열립니다.
  kakaoTalkUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeoNZjXg791ZlJTlT2gXl5PlSlqn3D6oUDalSZoenNO-Djpbw/viewform?usp=publish-editor',
  kakaoUnavailableNotice:
    '해온상담실 카카오톡 예약 링크가 연결될 예정입니다. (연습용 예시 페이지)',
  // [입력 필요: 운영 시간]
  hours: '평일 10:00 - 20:00 / 토요일 10:00 - 15:00',
  // [입력 필요: 위치]
  location: '경기도 의왕시 계원대학로 66 (내손동, 계원예술대학교 평생교육원)',
  naverMapUrl:
    'https://map.naver.com/p/search/%EA%B3%84%EC%9B%90%EB%8C%80%ED%95%99%EA%B5%90%20%ED%8F%89%EC%83%9D%EA%B5%90%EC%9C%A1%EC%9B%90?c=15.00,0,0,0,dh',
  footerNotice: '연습용 예시 페이지',
} as const;

// [입력 필요: 실제 상담 프로그램명, 시간, 가격]
export const COUNSELING_PROGRAMS: CounselingProgram[] = [
  {
    id: 'individual',
    title: '개인 심리상담',
    description: '나만의 고민과 감정을 안전하게 탐색하는 1:1 대화',
    duration: '50분',
    price: '80,000원',
    sketchImageUrl: '/src/assets/images/program_individual_sketch_1796354989176.jpg',
    sketchImageAlt: '개인 심리상담을 상징하는 포근한 1인 안락의자와 작은 테이블 연필 스케치',
    watercolorImageUrl:
      '/src/assets/images/program_individual_watercolor_1796355010773.jpg',
    watercolorImageAlt:
      '개인 심리상담을 상징하는 포근한 1인 안락의자와 작은 테이블 수채화',
  },
  {
    id: 'couple',
    title: '커플·부부 상담',
    description: '서로의 마음을 이해하고 건강한 소통 방법을 찾는 시간',
    duration: '80분',
    price: '120,000원',
    sketchImageUrl: '/src/assets/images/program_couple_sketch_1796354989293.jpg',
    sketchImageAlt: '커플·부부 상담을 상징하는 마주 놓인 두 안락의자와 찻잔 연필 스케치',
    watercolorImageUrl:
      '/src/assets/images/program_couple_watercolor_1796355010696.jpg',
    watercolorImageAlt: '커플·부부 상담을 상징하는 마주 놓인 두 안락의자와 찻잔 수채화',
  },
  {
    id: 'first-visit',
    title: '첫 방문 마음 점검',
    description: '상담이 처음인 분을 위한 가벼운 초기 탐색 상담',
    duration: '40분',
    price: '50,000원',
    sketchImageUrl:
      '/src/assets/images/program_first_visit_sketch_1796354990193.jpg',
    sketchImageAlt:
      '첫 방문 마음 점검을 상징하는 따뜻한 찻주전자와 카모마일 꽃, 노트 연필 스케치',
    watercolorImageUrl:
      '/src/assets/images/program_first_visit_watercolor_1796355010960.jpg',
    watercolorImageAlt:
      '첫 방문 마음 점검을 상징하는 따뜻한 찻주전자와 카모마일 꽃, 노트 수채화',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'confidentiality',
    question: 'Q. 상담 내용은 비밀이 보장되나요?',
    answer:
      '모든 상담 내용은 관련 법령과 윤리 규정에 따라 철저히 비밀이 보장됩니다.',
  },
  {
    id: 'first-session',
    question: 'Q. 첫 상담은 어떻게 진행되나요?',
    answer:
      '현재 겪고 계신 어려움과 상담을 통해 기대하는 변화를 편안하게 나누며 방향을 함께 정합니다.',
  },
  {
    id: 'reschedule',
    question: 'Q. 예약 변경이나 취소는 어떻게 하나요?',
    answer:
      '카카오톡 문의 링크를 통해 상담 하루 전까지 말씀해 주시면 일정 변경을 도와드립니다.',
  },
];
