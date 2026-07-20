// 링고(Lingo) 영어 어학원 데모 데이터.
export interface Level {
  key: string;
  name: string;
  tag: string; // 대상 한 줄
  weeks: string;
  goal: string;
  items: string[];
}

export const LEVELS: Level[] = [
  {
    key: "starter",
    name: "입문",
    tag: "알파벳부터 다시, 부담 없이",
    weeks: "8주 과정",
    goal: "기초 문장으로 나를 소개하고 일상 표현 말하기",
    items: ["발음·파닉스 기초", "핵심 생활 표현 200", "현재/과거 기본 문장", "1:1 발화 연습"],
  },
  {
    key: "basic",
    name: "초급",
    tag: "여행·일상 회화가 되는 단계",
    weeks: "12주 과정",
    goal: "여행·쇼핑·약속 등 실생활 상황을 스스로 해결",
    items: ["상황별 롤플레이", "빈출 패턴 회화", "듣기 감 잡기", "짧은 스피치"],
  },
  {
    key: "inter",
    name: "중급",
    tag: "내 의견을 영어로 말하기",
    weeks: "16주 과정",
    goal: "일·이슈에 대해 근거를 들어 의견을 주고받기",
    items: ["토픽 디스커션", "비즈니스 표현", "발표·설득 스피킹", "뉴스 리스닝"],
  },
  {
    key: "advanced",
    name: "고급",
    tag: "원어민처럼 자연스럽게",
    weeks: "맞춤 과정",
    goal: "뉘앙스·관용표현까지 자연스러운 원어민급 회화",
    items: ["네이티브 뉘앙스", "프레젠테이션", "인터뷰·협상", "원어민 1:1 심화"],
  },
];

export interface Teacher {
  id: string;
  name: string;
  role: string;
  specialty: string;
  photo: string;
}

export const TEACHERS: Teacher[] = [
  { id: "t1", name: "Emma", role: "원어민 강사", specialty: "스피킹 · 발음 교정", photo: "/demo/lingo/teacher-1-v2.jpg" },
  { id: "t2", name: "David", role: "원어민 강사", specialty: "비즈니스 · 토론", photo: "/demo/lingo/teacher-2-v2.jpg" },
  { id: "t3", name: "김서연", role: "학습 코치", specialty: "문법 · 레벨 관리", photo: "/demo/lingo/teacher-3-v2.jpg" },
  { id: "t4", name: "이준호", role: "학습 코치", specialty: "왕초보 · 발화 습관", photo: "/demo/lingo/teacher-4-v2.jpg" },
];

export const VALUES: { icon: string; title: string; desc: string }[] = [
  { icon: "Users", title: "소수정예 4인", desc: "한 반 최대 4명. 말할 기회가 확실히 많습니다." },
  { icon: "Target", title: "레벨별 맞춤", desc: "레벨 테스트로 딱 맞는 반부터 시작해요." },
  { icon: "Mic", title: "스피킹 중심", desc: "문법 암기가 아니라, 입이 트이는 수업." },
  { icon: "Globe", title: "원어민 + 코치", desc: "원어민 회화 + 한국인 코치의 밀착 관리." },
  { icon: "CalendarCheck", title: "유연한 시간표", desc: "아침·저녁·주말반까지, 내 일정에 맞춰서." },
  { icon: "LineChart", title: "성과 리포트", desc: "월별 성장 리포트로 실력 변화를 눈으로." },
];

export const STATS = [
  { n: "1,200+", label: "누적 수강생" },
  { n: "94%", label: "재수강률" },
  { n: "4.9", label: "수강 만족도" },
  { n: "3개월", label: "평균 레벨업" },
];

export const REVIEWS = [
  { name: "정하은", course: "초급 · 3개월", body: "10년 만에 다시 시작했는데 소수정예라 말할 기회가 많아요. 이제 여행 가서 안 쫄아요!" },
  { name: "박시우", course: "중급 · 6개월", body: "비즈니스 회화반 듣고 화상회의에서 발표까지 했어요. 코치님 피드백이 진짜 꼼꼼해요." },
  { name: "김지민", course: "입문 · 2개월", body: "왕초보였는데 발음부터 잡아주셔서 입이 트이는 게 느껴져요. 부담 없이 다닐 만해요." },
];

// 무료 레벨 테스트 — 각 보기에 점수. 합계로 레벨 추천.
export interface TestQuestion {
  q: string;
  options: { label: string; score: number }[];
}
export const TEST_QUESTIONS: TestQuestion[] = [
  {
    q: "영어로 나를 소개할 수 있나요?",
    options: [
      { label: "이름 정도만…", score: 0 },
      { label: "직업·취미까지 짧게", score: 1 },
      { label: "자연스럽게 대화로", score: 2 },
    ],
  },
  {
    q: "카페에서 영어로 주문·요청이 되나요?",
    options: [
      { label: "손짓 발짓이 필요해요", score: 0 },
      { label: "기본 주문은 OK", score: 1 },
      { label: "변경·컴플레인도 가능", score: 2 },
    ],
  },
  {
    q: "관심 주제로 의견을 말할 수 있나요?",
    options: [
      { label: "단어만 나열돼요", score: 0 },
      { label: "짧은 문장으로 조금", score: 1 },
      { label: "근거 들어 설명 가능", score: 2 },
    ],
  },
  {
    q: "영어 영상/뉴스를 자막 없이 듣나요?",
    options: [
      { label: "거의 안 들려요", score: 0 },
      { label: "익숙한 주제는 대충", score: 1 },
      { label: "대부분 이해돼요", score: 2 },
    ],
  },
  {
    q: "회의·발표를 영어로 해야 한다면?",
    options: [
      { label: "상상만 해도 진땀…", score: 0 },
      { label: "준비하면 가능", score: 1 },
      { label: "즉석에서도 OK", score: 2 },
    ],
  },
];

export function recommendLevel(total: number): Level {
  if (total <= 2) return LEVELS[0];
  if (total <= 5) return LEVELS[1];
  if (total <= 8) return LEVELS[2];
  return LEVELS[3];
}
