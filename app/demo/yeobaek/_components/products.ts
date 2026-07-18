// 여백(YEOBAEK) 리빙·오브제 카탈로그. 데모용 정적 데이터.
export type Category = "tableware" | "object" | "fabric" | "light";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  colors: string[];
  badge?: "BEST" | "NEW";
  desc: string;
}

export const CATEGORIES: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "tableware", label: "테이블웨어" },
  { key: "object", label: "오브제" },
  { key: "fabric", label: "패브릭" },
  { key: "light", label: "조명" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "무유 도자 접시 4P",
    price: 38000,
    category: "tableware",
    image: "/demo/yeobaek/prod-1.jpg",
    colors: ["아이보리", "그레이"],
    badge: "BEST",
    desc: "유약을 덜어낸 무유 질감. 어떤 음식도 담담하게 받아내는 4인 세트.",
  },
  {
    id: "p2",
    name: "스톤웨어 머그 2P",
    price: 22000,
    category: "tableware",
    image: "/demo/yeobaek/prod-2.jpg",
    colors: ["그레이", "브라운"],
    desc: "손에 감기는 두께감. 따뜻한 음료가 오래 식지 않는 스톤웨어.",
  },
  {
    id: "p3",
    name: "세라믹 오브제 · 라운드",
    price: 52000,
    category: "object",
    image: "/demo/yeobaek/prod-3.jpg",
    colors: ["아이보리", "클레이"],
    badge: "NEW",
    desc: "선반 위 여백을 채우는 둥근 오브제. 빛에 따라 그림자가 달라집니다.",
  },
  {
    id: "p4",
    name: "월넛 우드 트레이",
    price: 29000,
    category: "object",
    image: "/demo/yeobaek/prod-4.jpg",
    colors: ["내추럴", "다크"],
    desc: "원목 결을 살린 트레이. 커피 한 잔도 정갈한 한 상이 됩니다.",
  },
  {
    id: "p5",
    name: "워싱 린넨 테이블러너",
    price: 24000,
    category: "fabric",
    image: "/demo/yeobaek/prod-5.jpg",
    colors: ["오트밀", "세이지"],
    desc: "여러 번 워싱한 부드러운 린넨. 구김마저 멋이 되는 소재.",
  },
  {
    id: "p6",
    name: "무드 세라믹 조명",
    price: 89000,
    category: "light",
    image: "/demo/yeobaek/prod-6.jpg",
    colors: ["아이보리", "클레이", "차콜"],
    badge: "BEST",
    desc: "은은하게 번지는 무드등. 밤의 공간에 온도를 더합니다.",
  },
];

export const FREE_SHIPPING = 50000;

export const won = (n: number) => `₩${n.toLocaleString("ko-KR")}`;
