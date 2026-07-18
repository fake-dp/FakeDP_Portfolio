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
  rating: number;
  reviewCount: number;
  story: string;
  spec: { label: string; value: string }[];
}

export const CATEGORIES: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "전체" },
  { key: "tableware", label: "테이블웨어" },
  { key: "object", label: "오브제" },
  { key: "fabric", label: "패브릭" },
  { key: "light", label: "조명" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  tableware: "테이블웨어",
  object: "오브제",
  fabric: "패브릭",
  light: "조명",
};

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
    rating: 4.9,
    reviewCount: 312,
    story:
      "표면의 유약을 덜어내 흙 본연의 질감을 살렸습니다. 매트한 표면은 음식의 색을 과장하지 않고 담담하게 받아냅니다. 지름 21cm로 메인 요리부터 샐러드까지 두루 쓰기 좋은 4인 세트예요.",
    spec: [
      { label: "구성", value: "접시 4P (지름 21cm)" },
      { label: "소재", value: "석기질 도자, 무유 마감" },
      { label: "관리", value: "전자레인지·식기세척기 사용 가능" },
      { label: "원산지", value: "국내 공방 제작" },
    ],
  },
  {
    id: "p2",
    name: "스톤웨어 머그 2P",
    price: 22000,
    category: "tableware",
    image: "/demo/yeobaek/prod-2.jpg",
    colors: ["그레이", "브라운"],
    desc: "손에 감기는 두께감. 따뜻한 음료가 오래 식지 않는 스톤웨어.",
    rating: 4.8,
    reviewCount: 189,
    story:
      "두툼한 스톤웨어는 열을 오래 머금어 따뜻한 음료가 쉽게 식지 않습니다. 손잡이는 손가락이 편안하게 걸리는 각도로 빚었어요. 커피도, 차도, 아침의 온도를 오래 붙잡아 둡니다.",
    spec: [
      { label: "구성", value: "머그 2P (300ml)" },
      { label: "소재", value: "스톤웨어" },
      { label: "관리", value: "전자레인지·식기세척기 사용 가능" },
      { label: "원산지", value: "국내 공방 제작" },
    ],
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
    rating: 4.9,
    reviewCount: 87,
    story:
      "기능보다 존재로 공간을 정돈하는 오브제입니다. 둥근 곡면은 빛의 방향에 따라 그림자를 다르게 그려내, 하루의 시간을 조용히 보여줍니다. 선반이나 협탁 위 작은 여백에 두세요.",
    spec: [
      { label: "크기", value: "지름 12 × 높이 15cm" },
      { label: "소재", value: "세라믹, 무광 마감" },
      { label: "특징", value: "핸드메이드 · 개체별 미세 차이" },
      { label: "원산지", value: "국내 공방 제작" },
    ],
  },
  {
    id: "p4",
    name: "월넛 우드 트레이",
    price: 29000,
    category: "object",
    image: "/demo/yeobaek/prod-4.jpg",
    colors: ["내추럴", "다크"],
    desc: "원목 결을 살린 트레이. 커피 한 잔도 정갈한 한 상이 됩니다.",
    rating: 4.7,
    reviewCount: 143,
    story:
      "월넛 원목의 결을 그대로 살린 트레이입니다. 컵 하나, 접시 하나를 올려도 정갈한 한 상이 됩니다. 오일 마감으로 손끝에 닿는 감촉이 부드럽고, 쓸수록 색이 깊어집니다.",
    spec: [
      { label: "크기", value: "35 × 25 × 2cm" },
      { label: "소재", value: "월넛 원목, 천연 오일 마감" },
      { label: "관리", value: "물기는 바로 닦아 보관" },
      { label: "원산지", value: "국내 제작" },
    ],
  },
  {
    id: "p5",
    name: "워싱 린넨 테이블러너",
    price: 24000,
    category: "fabric",
    image: "/demo/yeobaek/prod-5.jpg",
    colors: ["오트밀", "세이지"],
    desc: "여러 번 워싱한 부드러운 린넨. 구김마저 멋이 되는 소재.",
    rating: 4.8,
    reviewCount: 96,
    story:
      "여러 번 워싱한 린넨은 처음부터 부드럽습니다. 자연스러운 구김이 오히려 멋이 되는 소재라, 다림질 없이도 근사한 식탁이 완성됩니다. 세탁할수록 결이 더 편안해집니다.",
    spec: [
      { label: "크기", value: "40 × 150cm" },
      { label: "소재", value: "리넨 100% (워싱 가공)" },
      { label: "관리", value: "찬물 손세탁·중성세제 권장" },
      { label: "원산지", value: "국내 봉제" },
    ],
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
    rating: 5.0,
    reviewCount: 254,
    story:
      "세라믹 갓을 통과한 빛은 은은하게 번져 공간에 온도를 더합니다. 3단계 밝기 조절로 독서등부터 취침등까지, 밤의 장면을 바꿔줍니다. 어떤 인테리어에도 조용히 스며드는 형태예요.",
    spec: [
      { label: "크기", value: "지름 16 × 높이 24cm" },
      { label: "밝기", value: "3단계 터치 조절 · 전구색" },
      { label: "전원", value: "USB-C 충전 · 무선" },
      { label: "원산지", value: "국내 공방 제작" },
    ],
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function relatedProducts(id: string, category: Category, n = 3) {
  return PRODUCTS.filter((p) => p.id !== id && p.category === category)
    .concat(PRODUCTS.filter((p) => p.id !== id && p.category !== category))
    .slice(0, n);
}

export const FREE_SHIPPING = 50000;

export const won = (n: number) => `₩${n.toLocaleString("ko-KR")}`;
