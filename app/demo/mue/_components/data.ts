// MUÉ 헤어&네일 살롱 데모 데이터.
export type Field = "hair" | "nail";

export interface Designer {
  id: string;
  name: string;
  role: string;
  field: Field;
  specialty: string;
  photo: string;
  years: string;
}

export interface Service {
  id: string;
  name: string;
  field: Field;
  duration: number; // 분
  price: number; // ~부터
  desc: string;
}

export const DESIGNERS: Designer[] = [
  {
    id: "jian",
    name: "서지안",
    role: "헤어 디렉터",
    field: "hair",
    specialty: "커트 · 펌 디자인",
    photo: "/demo/mue/designer-1.jpg",
    years: "경력 14년",
  },
  {
    id: "ire",
    name: "이레",
    role: "컬러 스페셜리스트",
    field: "hair",
    specialty: "염색 · 톤 보정",
    photo: "/demo/mue/designer-2.jpg",
    years: "경력 9년",
  },
  {
    id: "haneul",
    name: "하늘",
    role: "네일 아티스트",
    field: "nail",
    specialty: "아트 · 시즌 디자인",
    photo: "/demo/mue/designer-3.jpg",
    years: "경력 8년",
  },
  {
    id: "yuna",
    name: "유나",
    role: "네일 · 케어",
    field: "nail",
    specialty: "젤 · 페디 · 케어",
    photo: "/demo/mue/designer-4.jpg",
    years: "경력 6년",
  },
];

export const SERVICES: Service[] = [
  { id: "cut", name: "디자인 커트", field: "hair", duration: 60, price: 30000, desc: "얼굴형·모질에 맞춘 커트" },
  { id: "perm", name: "펌 디자인", field: "hair", duration: 150, price: 120000, desc: "손질 쉬운 자연스러운 펌" },
  { id: "color", name: "컬러 · 염색", field: "hair", duration: 120, price: 90000, desc: "톤 보정까지 맞춤 컬러" },
  { id: "clinic", name: "헤어 클리닉", field: "hair", duration: 40, price: 50000, desc: "손상모 집중 케어" },
  { id: "gel", name: "젤 네일", field: "nail", duration: 90, price: 55000, desc: "깔끔하게 오래가는 젤" },
  { id: "art", name: "아트 네일", field: "nail", duration: 120, price: 75000, desc: "시즌·맞춤 아트 디자인" },
  { id: "pedi", name: "페디큐어", field: "nail", duration: 80, price: 60000, desc: "발끝까지 완성하는 케어" },
  { id: "care", name: "케어 · 제거", field: "nail", duration: 40, price: 25000, desc: "손톱 정리·젤 제거" },
];

export interface Work {
  id: string;
  cat: "nail" | "hair" | "color";
  label: string;
  image: string;
}

export const GALLERY_CATS: { key: "all" | "nail" | "hair" | "color"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "nail", label: "네일" },
  { key: "hair", label: "헤어" },
  { key: "color", label: "컬러" },
];

export const WORKS: Work[] = [
  { id: "w1", cat: "nail", label: "글레이즈 젤", image: "/demo/mue/work-1-2.jpg" },
  { id: "w2", cat: "hair", label: "레이어드 컷", image: "/demo/mue/work-2-2.jpg" },
  { id: "w3", cat: "color", label: "애쉬 브라운", image: "/demo/mue/work-3-2.jpg" },
  { id: "w4", cat: "nail", label: "프렌치 아트", image: "/demo/mue/work-4-2.jpg" },
  { id: "w5", cat: "hair", label: "허쉬 펌", image: "/demo/mue/work-5-2.jpg" },
  { id: "w6", cat: "color", label: "뮤트 베이지", image: "/demo/mue/work-6-2.jpg" },
  { id: "w7", cat: "nail", label: "시즌 플라워", image: "/demo/mue/work-7-2.jpg" },
  { id: "w8", cat: "hair", label: "내추럴 셋업", image: "/demo/mue/work-8-2.jpg" },
];

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
export const dur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}시간${m % 60 ? ` ${m % 60}분` : ""}` : `${m}분`);
