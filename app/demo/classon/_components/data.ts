// 클래스온(ClassOn) 온라인 클래스 플랫폼 데모 데이터.
export type Cat = "dev" | "design" | "data" | "biz" | "video";

export const CATEGORIES: { key: Cat | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "dev", label: "개발" },
  { key: "design", label: "디자인" },
  { key: "data", label: "데이터" },
  { key: "biz", label: "생산성" },
  { key: "video", label: "영상" },
];
export const CAT_LABEL: Record<Cat, string> = {
  dev: "개발", design: "디자인", data: "데이터", biz: "생산성", video: "영상",
};

export interface Lesson { title: string; min: number; preview?: boolean }
export interface Chapter { title: string; lessons: Lesson[] }

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: Cat;
  level: "입문" | "초급" | "중급";
  price: number;
  rating: number;
  students: number;
  thumb: string;
  badge?: "BEST" | "NEW";
  summary: string;
  points: string[];
  chapters: Chapter[];
}

export const COURSES: Course[] = [
  {
    id: "c1",
    title: "왕초보 웹개발 첫걸음",
    instructor: "박준영",
    category: "dev",
    level: "입문",
    price: 88000,
    rating: 4.9,
    students: 1240,
    thumb: "/demo/classon/course-1-v2.jpg",
    badge: "BEST",
    summary: "HTML/CSS부터 첫 웹사이트 배포까지, 비전공자도 끝까지 따라오는 입문 강의.",
    points: ["코딩 0경험 OK", "실습 프로젝트 3개", "평생 소장 · 무제한 시청"],
    chapters: [
      { title: "1. 웹이 동작하는 원리", lessons: [
        { title: "오리엔테이션", min: 8, preview: true },
        { title: "HTML 기본 구조", min: 14 },
        { title: "태그로 페이지 만들기", min: 18 },
      ]},
      { title: "2. CSS로 꾸미기", lessons: [
        { title: "선택자와 박스 모델", min: 16 },
        { title: "Flex로 레이아웃 잡기", min: 22 },
        { title: "반응형 기초", min: 19 },
      ]},
      { title: "3. 첫 사이트 배포", lessons: [
        { title: "프로젝트: 소개 페이지", min: 28 },
        { title: "무료로 배포하기", min: 12 },
      ]},
    ],
  },
  {
    id: "c2",
    title: "피그마로 시작하는 UI 디자인",
    instructor: "이서아",
    category: "design",
    level: "입문",
    price: 99000,
    rating: 4.8,
    students: 980,
    thumb: "/demo/classon/course-2-v2.jpg",
    badge: "NEW",
    summary: "디자인 툴이 처음이어도, 실제 앱 화면을 직접 그리며 배우는 피그마 실전.",
    points: ["실무 컴포넌트 설계", "디자인 시스템 입문", "포트폴리오용 결과물"],
    chapters: [
      { title: "1. 피그마 익히기", lessons: [
        { title: "인터페이스 투어", min: 10, preview: true },
        { title: "프레임과 오토레이아웃", min: 20 },
      ]},
      { title: "2. 화면 설계", lessons: [
        { title: "컴포넌트와 변형", min: 24 },
        { title: "실전: 앱 홈 화면", min: 30 },
      ]},
    ],
  },
  {
    id: "c3",
    title: "실전 데이터 분석 with 파이썬",
    instructor: "김도현",
    category: "data",
    level: "중급",
    price: 132000,
    rating: 4.9,
    students: 760,
    thumb: "/demo/classon/course-3-v2.jpg",
    summary: "판다스로 진짜 데이터를 다루고, 시각화로 인사이트를 뽑아내는 실전 과정.",
    points: ["실무 데이터셋 실습", "Pandas · 시각화", "리포트 자동화"],
    chapters: [
      { title: "1. 데이터 다루기", lessons: [
        { title: "환경 세팅", min: 9, preview: true },
        { title: "Pandas 핵심", min: 26 },
        { title: "전처리 실전", min: 22 },
      ]},
      { title: "2. 분석과 시각화", lessons: [
        { title: "탐색적 분석", min: 24 },
        { title: "차트로 말하기", min: 20 },
      ]},
    ],
  },
  {
    id: "c4",
    title: "노션으로 끝내는 업무 자동화",
    instructor: "한지우",
    category: "biz",
    level: "입문",
    price: 55000,
    rating: 4.8,
    students: 2100,
    thumb: "/demo/classon/course-4-v2.jpg",
    badge: "BEST",
    summary: "흩어진 업무를 노션 한 곳으로. 데이터베이스와 템플릿으로 반복을 없애세요.",
    points: ["바로 쓰는 템플릿 제공", "DB · 연동 자동화", "업무 정리 습관"],
    chapters: [
      { title: "1. 노션 기본", lessons: [
        { title: "블록과 페이지", min: 11, preview: true },
        { title: "데이터베이스 입문", min: 18 },
      ]},
      { title: "2. 자동화", lessons: [
        { title: "관계형 DB 설계", min: 21 },
        { title: "업무 대시보드 만들기", min: 25 },
      ]},
    ],
  },
  {
    id: "c5",
    title: "브랜딩을 위한 로고 디자인",
    instructor: "정하늘",
    category: "design",
    level: "초급",
    price: 77000,
    rating: 4.7,
    students: 540,
    thumb: "/demo/classon/course-5-v2.jpg",
    summary: "컨셉에서 시안까지, 팔리는 브랜드 로고를 만드는 실전 감각을 익힙니다.",
    points: ["컨셉 도출 프로세스", "타이포·그리드", "시안 제안 노하우"],
    chapters: [
      { title: "1. 브랜드 설계", lessons: [
        { title: "무드보드 만들기", min: 13, preview: true },
        { title: "컨셉 키워드", min: 17 },
      ]},
      { title: "2. 로고 제작", lessons: [
        { title: "그리드 로고", min: 26 },
        { title: "시안 정리·제안", min: 19 },
      ]},
    ],
  },
  {
    id: "c6",
    title: "영상 편집 프리미어 마스터",
    instructor: "오세진",
    category: "video",
    level: "중급",
    price: 110000,
    rating: 4.9,
    students: 690,
    thumb: "/demo/classon/course-6-v2.jpg",
    summary: "컷 편집부터 색보정·자막까지, 유튜브 퀄리티 영상을 혼자 완성하는 법.",
    points: ["실전 컷 편집", "색보정 · 사운드", "자막 · 썸네일"],
    chapters: [
      { title: "1. 편집 기본", lessons: [
        { title: "프리미어 첫 세팅", min: 12, preview: true },
        { title: "컷 편집 리듬", min: 23 },
      ]},
      { title: "2. 마감 퀄리티", lessons: [
        { title: "색보정 기초", min: 20 },
        { title: "자막과 출력", min: 16 },
      ]},
    ],
  },
];

// 카테고리 아이콘(lucide 이름) — 컴포넌트에서 매핑
export const CAT_ICON: Record<Cat, string> = {
  dev: "Code2", design: "Palette", data: "BarChart3", biz: "Zap", video: "Clapperboard",
};

export const HOME_STATS = [
  { n: "320+", label: "개설 강의" },
  { n: "48만", label: "누적 수강생" },
  { n: "4.9", label: "평균 만족도" },
  { n: "96%", label: "완주 추천율" },
];

export const PLATFORM_REVIEWS = [
  { name: "이지훈", course: "왕초보 웹개발", body: "비전공자인데 강의만 따라 했더니 첫 사이트를 배포했어요. 설명이 정말 친절해요." },
  { name: "박소미", course: "피그마 UI 디자인", body: "실무에서 바로 쓰는 컴포넌트 설계까지 배워서 포트폴리오가 확 좋아졌어요." },
  { name: "정우진", course: "파이썬 데이터 분석", body: "실제 데이터로 실습하니 이해가 빨라요. 리포트 자동화는 회사에서 바로 써먹었습니다." },
];

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id);
}
export function searchCourses(q: string, cat: Cat | "all") {
  const kw = q.trim().toLowerCase();
  return COURSES.filter((c) => {
    const catOk = cat === "all" || c.category === cat;
    const kwOk =
      !kw ||
      c.title.toLowerCase().includes(kw) ||
      c.instructor.toLowerCase().includes(kw) ||
      CAT_LABEL[c.category].includes(kw);
    return catOk && kwOk;
  });
}
export const won = (n: number) => `₩${n.toLocaleString("ko-KR")}`;
export function courseMeta(c: Course) {
  const lessons = c.chapters.reduce((s, ch) => s + ch.lessons.length, 0);
  const min = c.chapters.reduce((s, ch) => s + ch.lessons.reduce((a, l) => a + l.min, 0), 0);
  return { lessons, hours: Math.round((min / 60) * 10) / 10 };
}
