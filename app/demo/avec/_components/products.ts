// AVEC(아베크) 패션 커머스 데모 데이터.
export type Cat = "outer" | "top" | "bottom" | "dress";

export const CATEGORIES: { key: Cat | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "outer", label: "아우터" },
  { key: "top", label: "상의" },
  { key: "bottom", label: "하의" },
  { key: "dress", label: "원피스" },
];
export const CAT_LABEL: Record<Cat, string> = {
  outer: "아우터", top: "상의", bottom: "하의", dress: "원피스",
};

export interface Color { name: string; hex: string }
export interface Product {
  id: string;
  name: string;
  category: Cat;
  price: number;
  colors: Color[];
  sizes: string[];
  image: string;
  badge?: "BEST" | "NEW";
  desc: string;
  detail: { label: string; value: string }[];
}

export const PRODUCTS: Product[] = [
  {
    id: "f1", name: "오버사이즈 울 코트", category: "outer", price: 189000,
    colors: [{ name: "차콜", hex: "#3A3A3C" }, { name: "카멜", hex: "#B08655" }],
    sizes: ["S", "M", "L"], image: "/demo/avec/prod-1-v2.jpg", badge: "BEST",
    desc: "군더더기 없는 라인의 오버사이즈 울 코트. 어깨를 편하게 감싸는 드롭 숄더.",
    detail: [{ label: "소재", value: "울 70% · 폴리 30%" }, { label: "핏", value: "오버사이즈" }, { label: "안감", value: "전체 안감" }],
  },
  {
    id: "f2", name: "캐시미어 블렌드 니트", category: "top", price: 98000,
    colors: [{ name: "크림", hex: "#EDE6D6" }, { name: "그레이", hex: "#9A9A97" }],
    sizes: ["FREE"], image: "/demo/avec/prod-2-v2.jpg", badge: "NEW",
    desc: "부드럽게 감기는 캐시미어 블렌드. 데일리로 겹쳐 입기 좋은 라운드넥.",
    detail: [{ label: "소재", value: "캐시미어 20% · 울 50% · 나일론 30%" }, { label: "핏", value: "세미 오버" }, { label: "촉감", value: "부드러움" }],
  },
  {
    id: "f3", name: "와이드 슬랙스", category: "bottom", price: 79000,
    colors: [{ name: "블랙", hex: "#1C1C1E" }, { name: "베이지", hex: "#C8BBA4" }],
    sizes: ["S", "M", "L"], image: "/demo/avec/prod-3-v2.jpg",
    desc: "다리 라인을 길게 빼주는 와이드 슬랙스. 자연스러운 드레이프.",
    detail: [{ label: "소재", value: "폴리 88% · 레이온 12%" }, { label: "핏", value: "하이웨스트 와이드" }, { label: "밑단", value: "언밑단" }],
  },
  {
    id: "f4", name: "셔츠 원피스", category: "dress", price: 119000,
    colors: [{ name: "화이트", hex: "#F3F1EA" }, { name: "네이비", hex: "#2A3346" }],
    sizes: ["S", "M", "L"], image: "/demo/avec/prod-4-v2.jpg",
    desc: "벨트로 실루엣을 잡는 셔츠 원피스. 출근부터 주말까지 하나로.",
    detail: [{ label: "소재", value: "코튼 60% · 텐셀 40%" }, { label: "핏", value: "세미 A라인" }, { label: "구성", value: "벨트 포함" }],
  },
  {
    id: "f5", name: "램스울 가디건", category: "top", price: 89000,
    colors: [{ name: "오트밀", hex: "#D8CDB6" }, { name: "브라운", hex: "#7A5C43" }],
    sizes: ["FREE"], image: "/demo/avec/prod-5-v2.jpg",
    desc: "단추 하나로 분위기가 사는 램스울 가디건. 봄가을 필수템.",
    detail: [{ label: "소재", value: "램스울 100%" }, { label: "핏", value: "레귤러" }, { label: "포인트", value: "메탈 단추" }],
  },
  {
    id: "f6", name: "스트레이트 데님", category: "bottom", price: 69000,
    colors: [{ name: "라이트블루", hex: "#A9BBD0" }, { name: "미드블루", hex: "#5E7290" }],
    sizes: ["25", "26", "27", "28"], image: "/demo/avec/prod-6-v2.jpg", badge: "BEST",
    desc: "군살 없이 떨어지는 스트레이트 데님. 어떤 상의와도 잘 맞아요.",
    detail: [{ label: "소재", value: "코튼 99% · 스판 1%" }, { label: "핏", value: "미드라이즈 스트레이트" }, { label: "신축성", value: "약간 있음" }],
  },
  {
    id: "f7", name: "클래식 트렌치 코트", category: "outer", price: 219000,
    colors: [{ name: "베이지", hex: "#C4AE86" }],
    sizes: ["S", "M", "L"], image: "/demo/avec/prod-7-v2.jpg", badge: "NEW",
    desc: "한 벌로 완성되는 클래식 트렌치. 스톰 플랩과 벨트 디테일.",
    detail: [{ label: "소재", value: "코튼 65% · 폴리 35%" }, { label: "핏", value: "레귤러" }, { label: "디테일", value: "더블 버튼 · 벨트" }],
  },
  {
    id: "f8", name: "실크 블라우스", category: "top", price: 89000,
    colors: [{ name: "아이보리", hex: "#EFE9DC" }, { name: "블랙", hex: "#1C1C1E" }],
    sizes: ["S", "M", "L"], image: "/demo/avec/prod-8-v2.jpg",
    desc: "은은한 광택의 실크 블라우스. 툭 걸쳐도 격이 살아요.",
    detail: [{ label: "소재", value: "실크 92% · 스판 8%" }, { label: "핏", value: "세미 루즈" }, { label: "관리", value: "드라이 권장" }],
  },
];

export const SIZE_GUIDE = {
  cols: ["사이즈", "어깨", "가슴", "총장"],
  rows: [
    ["S", "39", "96", "68"],
    ["M", "41", "100", "70"],
    ["L", "43", "104", "72"],
  ],
  note: "단위 cm · 측정 방법에 따라 1~3cm 오차가 있을 수 있어요.",
};

export const FREE_SHIP = 100000;
export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
export function getProduct(id: string) { return PRODUCTS.find((p) => p.id === id); }
export function related(id: string, cat: Cat, n = 4) {
  return PRODUCTS.filter((p) => p.id !== id && p.category === cat)
    .concat(PRODUCTS.filter((p) => p.id !== id && p.category !== cat))
    .slice(0, n);
}
