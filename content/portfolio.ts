import type { PortfolioCase } from "@/types/content";

// 포트폴리오 6종(S-3 정본). slug/category/contactType 100% 일치.
// MVP 더미: lighthouse·demoUrl 미포함 → 상세에서 해당 블록 미렌더/"준비 중"(#2/#3).
// 이미지는 경로만(실제 파일 전엔 회색 placeholder, ImageWithFallback 처리).
export const portfolio: PortfolioCase[] = [
  {
    slug: "shop",
    title: "여백 · 리빙 오브제 스토어",
    label: "쇼핑몰",
    category: "shop",
    contactType: "custom",
    summary: "상세·장바구니·마이페이지까지 갖춘 멀티페이지 커머스",
    thumbnail: "/demo/yeobaek/shot-desktop-2.jpg",
    hero: "/demo/yeobaek/shot-desktop-2.jpg",
    intro:
      "소규모 리빙 브랜드를 위한 판매 중심 쇼핑몰입니다. 홍보용 랜딩을 넘어, 상품 목록·상세·장바구니·주문·로그인·마이페이지까지 실제로 동작하는 멀티페이지 커머스로 구현했습니다. 장바구니·찜은 localStorage에 저장돼 새로고침해도 유지되고, 쿠폰·주문 완료·주문내역까지 구매 흐름 전체를 체험할 수 있습니다.",
    features: [
      "상품 목록 · 카테고리 필터 · 정렬 + 상품 상세 페이지",
      "옵션(색상/수량) · 슬라이드 장바구니 · 쿠폰 · 주문/결제 플로우",
      "로그인 · 마이페이지(주문내역·찜·쿠폰·회원정보)",
      "장바구니·찜 localStorage 저장 (새로고침 유지)",
    ],
    designPoints: [
      {
        title: "제품에 집중시키는 화면",
        body: "따뜻한 페이퍼 톤과 명조 타이포로, 제품이 살아나도록 카드와 상세를 절제되게 구성했습니다.",
      },
      {
        title: "실제로 돌아가는 커머스",
        body: "퀵 담기 → 옵션 → 장바구니 → 로그인 → 결제 → 주문내역까지, 홍보 페이지가 아니라 서비스처럼 동작하도록 설계했습니다.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Context API",
      "Vercel",
    ],
    responsive:
      "데스크톱 3열 그리드가 모바일에선 2열로 재배치되고, 장바구니 버튼을 엄지 영역에 배치했습니다.",
    responsiveShots: ["/demo/yeobaek/shot-desktop-2.jpg", "/demo/yeobaek/shot-mobile-3.jpg"],
    demoUrl: "/demo/yeobaek",
  },
  {
    slug: "fashion",
    title: "AVEC · 패션 스토어",
    label: "쇼핑몰",
    category: "shop",
    contactType: "custom",
    summary: "사이즈·컬러·룩북까지 갖춘 에디토리얼 패션 커머스",
    thumbnail: "/demo/avec/shot-desktop-3.jpg",
    hero: "/demo/avec/shot-desktop-3.jpg",
    intro:
      "미니멀 패션 브랜드 ‘AVEC’의 온라인 스토어입니다. 같은 커머스라도 리빙(여백)과 전혀 다르게, 에디토리얼 모노톤과 풀블리드 캠페인·룩북으로 브랜드 무드를 앞세웠습니다. 사이즈·컬러 옵션, 사이즈 가이드, 코디 추천, 슬라이드 장바구니까지 패션 쇼핑에 필요한 흐름을 실제로 동작하게 구현했습니다.",
    features: [
      "풀블리드 캠페인 히어로 · 룩북 섹션",
      "사이즈(S/M/L)·컬러 스와치 선택 + 사이즈 가이드",
      "상품 상세 · 코디(STYLE IT WITH) 추천",
      "슬라이드 장바구니 + 무료배송 진행바 (localStorage)",
    ],
    designPoints: [
      {
        title: "브랜드 무드를 파는 커머스",
        body: "에디토리얼 모노톤과 큰 캠페인 이미지로, 상품보다 ‘브랜드 분위기’를 먼저 각인시킵니다.",
      },
      {
        title: "같은 커머스도 전혀 다르게",
        body: "따뜻한 리빙 편집샵(여백)과 정반대인 크리스프 패션 톤으로, 커머스 스펙트럼의 폭을 보여줍니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Context API", "Vercel"],
    responsive:
      "데스크톱 4열 그리드가 모바일에선 2열로 재배치되고, 사이즈·컬러 선택과 장바구니가 엄지 영역에서 편하게 작동합니다.",
    responsiveShots: ["/demo/avec/shot-desktop-3.jpg", "/demo/avec/shot-mobile-4.jpg"],
    demoUrl: "/demo/avec",
  },
  {
    slug: "hospital",
    title: "세움 정형외과",
    label: "병원",
    category: "hospital",
    contactType: "business",
    summary: "정확한 진단과 예약 동선을 담은 척추·관절 클리닉",
    thumbnail: "/portfolio/ortho-desktop.jpg",
    hero: "/portfolio/ortho-desktop.jpg",
    intro:
      "척추·관절·스포츠손상을 다루는 정형외과 ‘세움 정형외과’의 홈페이지입니다. 메디컬 블루 톤으로 신뢰감을 주고, 증상별 진료 안내부터 온라인 예약까지 환자가 헤매지 않도록 동선을 설계했습니다.",
    features: [
      "증상별 진료 클리닉 6종 안내",
      "온라인 예약 (진료항목·날짜·시간 선택)",
      "의료진·시설·병원 강점 소개",
      "진료시간·오시는 길 (약도)",
    ],
    designPoints: [
      {
        title: "신뢰를 주는 메디컬 톤",
        body: "블루·화이트 팔레트와 절제된 여백으로, 의료 서비스에 어울리는 차분하고 정돈된 신뢰감을 줍니다.",
      },
      {
        title: "예약으로 향하는 동선",
        body: "상단 유틸바·헤더·각 섹션에서 예약·전화로 바로 이어지고, 온라인 예약은 항목→날짜→시간을 한 흐름으로 묶었습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "대기실에서 자주 보는 모바일을 우선으로, 예약 폼과 진료 안내가 좁은 화면에서도 편하게 읽히도록 재배치했습니다.",
    responsiveShots: ["/portfolio/ortho-desktop.jpg", "/portfolio/ortho-mobile.jpg"],
    demoUrl: "/demo/ortho",
  },
  {
    slug: "derm",
    title: "ÉCLAT 피부과",
    label: "병원",
    category: "hospital",
    contactType: "business",
    summary: "브랜드 캠페인처럼 만든 다크 럭셔리 피부과",
    thumbnail: "/portfolio/eclat-desktop.jpg",
    hero: "/portfolio/eclat-desktop.jpg",
    intro:
      "색소·리프팅·안티에이징을 다루는 프리미엄 미용 피부과 ‘ÉCLAT’의 사이트입니다. 병원 브로셔가 아니라 하이엔드 뷰티 ‘브랜드 캠페인’처럼, 풀블리드 히어로와 경험형 인터랙션으로 설계했습니다.",
    features: [
      "드래그 Before/After 슬라이더 (글로우 리빌)",
      "단계별 1분 피부 진단 → 맞춤 프로그램 결과",
      "시술 담기 → 나만의 케어 패키지·예상 견적 (커머스형)",
      "관심 시술·시간 선택형 상담 예약 · 플로팅 퀵메뉴",
    ],
    designPoints: [
      {
        title: "브로셔가 아닌 ‘경험’",
        body: "드래그 슬라이더·피부 진단·패키지 빌더로, 읽는 사이트가 아니라 직접 해보는 경험형 사이트로 만들었습니다.",
      },
      {
        title: "같은 업종도 전혀 다르게",
        body: "밝은 임상형 정형외과와 정반대인 다크 럭셔리로 설계해, 같은 ‘병원’도 진료과에 따라 완전히 다른 얼굴을 가질 수 있음을 보여줍니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "다크 톤과 여백을 유지하면서, 모바일에선 시그니처·솔루션·예약이 세로로 편하게 읽히도록 재배치했습니다.",
    responsiveShots: ["/portfolio/eclat-desktop.jpg", "/portfolio/eclat-mobile.jpg"],
    demoUrl: "/demo/eclat",
  },
  {
    slug: "dental",
    title: "바른이 치과",
    label: "병원",
    category: "hospital",
    contactType: "business",
    summary: "‘정직·투명’을 컨셉으로 만든 친근한 동네 치과",
    thumbnail: "/portfolio/dental-desktop.jpg",
    hero: "/portfolio/dental-desktop.jpg",
    intro:
      "치과의 가장 큰 불안인 ‘과잉진료·비용’을 정면으로 다룬 치과 사이트입니다. 웜 화이트와 프레시 틸로 친근하게, ‘필요한 치료만·비용은 미리’라는 정직한 컨셉을 인터랙션으로 풀었습니다.",
    features: [
      "인터랙티브 치아 자가진단 (치열 부위 클릭 → 증상·진료)",
      "투명 진료비 계산기 (시술 담으면 예상 비용 범위 공개)",
      "정직한 4가지 약속 · 진료 안내 · 의료진",
      "야간·주말 반영 진료 예약 · 오시는 길",
    ],
    designPoints: [
      {
        title: "불안을 해소하는 컨셉",
        body: "‘과잉진료 없음·비용 미리 공개’를 브랜드 축으로 잡아, 흔한 치과 사이트와 달리 신뢰 문제를 정면으로 다뤘습니다.",
      },
      {
        title: "같은 병원, 세 번째 얼굴",
        body: "임상형 정형외과·다크 럭셔리 피부과와 또 다른 친근한 틸 톤으로, 진료과마다 완전히 다른 결을 보여줍니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "온 가족이 모바일로 자주 보는 만큼, 치아 지도·진료비 계산기·예약이 좁은 화면에서도 편하게 작동하도록 다듬었습니다.",
    responsiveShots: ["/portfolio/dental-desktop.jpg", "/portfolio/dental-mobile.jpg"],
    demoUrl: "/demo/dental",
  },
  {
    slug: "beauty",
    title: "MUÉ 헤어&네일",
    label: "뷰티",
    category: "beauty",
    contactType: "business",
    summary: "디자이너를 골라 예약하는 헤어·네일 살롱 사이트",
    thumbnail: "/demo/mue/shot-desktop.jpg",
    hero: "/demo/mue/shot-desktop.jpg",
    intro:
      "헤어와 네일을 함께 다루는 살롱 ‘MUÉ’의 사이트입니다. 병원식 진료 예약과 다르게, ‘원하는 디자이너부터 고르는’ 예약 흐름과 작품 갤러리를 중심으로 살롱 특유의 감성을 담았습니다. 무드 플럼 톤과 세리프 타이포로 인스타 감성의 브랜드처럼 설계했습니다.",
    features: [
      "디자이너 우선 멀티스텝 예약 (디자이너 → 시술 → 날짜·시간 → 확인)",
      "시술 메뉴 · 소요시간 · 가격 안내 (헤어/네일)",
      "작품 갤러리 필터 (네일·헤어·컬러)",
      "디자이너 프로필 · 방문 후기 · 오시는 길",
    ],
    designPoints: [
      {
        title: "디자이너부터 고르는 예약",
        body: "진료항목이 아니라 사람(디자이너)을 먼저 고르는 살롱 실제 흐름을 그대로 옮겨, 단계별로 매끄럽게 예약이 완성됩니다.",
      },
      {
        title: "감성이 곧 신뢰인 업종",
        body: "무드 플럼 팔레트와 세리프 타이포, 작품 갤러리로 ‘잘하는 곳’이라는 인상을 비주얼로 먼저 전달합니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "모바일 예약 비중이 높은 만큼, 디자이너 선택·시간 슬롯·갤러리가 좁은 화면에서도 손가락으로 편하게 작동하도록 구성했습니다.",
    responsiveShots: ["/demo/mue/shot-desktop.jpg", "/demo/mue/shot-mobile.jpg"],
    demoUrl: "/demo/mue",
  },
  {
    slug: "education",
    title: "링고 어학원",
    label: "교육",
    category: "education",
    contactType: "business",
    summary: "레벨 테스트·커리큘럼까지, 전환되는 영어 학원 사이트",
    thumbnail: "/demo/lingo/shot-desktop-2.jpg",
    hero: "/demo/lingo/shot-desktop-2.jpg",
    intro:
      "소수정예 영어 회화 학원 ‘링고’의 사이트입니다. 밝고 에너지틱한 코럴 톤으로 신뢰와 활기를 주고, ‘무료 레벨 테스트’와 ‘레벨별 커리큘럼’을 인터랙티브하게 담아 방문자가 자연스럽게 상담 신청까지 이어지도록 설계했습니다.",
    features: [
      "1분 무료 레벨 테스트 (진단 → 추천 레벨)",
      "레벨별 커리큘럼 인터랙티브 탭",
      "강사진 · 수강 후기 · 성과 지표",
      "관심 과정·시간대 선택형 상담 신청",
    ],
    designPoints: [
      {
        title: "학습이 즐거워 보이게",
        body: "코럴+네이비의 밝은 팔레트와 라운드 타이포로, 부담 없이 시작하고 싶은 인상을 줍니다.",
      },
      {
        title: "테스트로 끌어들이는 동선",
        body: "레벨 테스트 → 추천 레벨 → 상담 신청까지 하나의 흐름으로 묶어 문의 전환을 높였습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "모바일에서 레벨 테스트·커리큘럼 탭·상담 폼이 좁은 화면에서도 손가락으로 편하게 작동하도록 구성했습니다.",
    responsiveShots: ["/demo/lingo/shot-desktop-2.jpg", "/demo/lingo/shot-mobile-2.jpg"],
    demoUrl: "/demo/lingo",
  },
  {
    slug: "class-platform",
    title: "클래스온 · 온라인 클래스 플랫폼",
    label: "교육",
    category: "education",
    contactType: "custom",
    summary: "강의 카탈로그·상세·수강까지 갖춘 에듀테크 플랫폼",
    thumbnail: "/demo/classon/shot-desktop-3.jpg",
    hero: "/demo/classon/shot-desktop-3.jpg",
    intro:
      "인프런·클래스101 같은 온라인 강의 플랫폼입니다. 학원 홍보 사이트가 아니라, 강의 카탈로그·필터부터 강의 상세(커리큘럼 아코디언·미리보기·수강평)·수강신청·내 강의실까지 실제로 동작하는 멀티페이지 에듀테크 서비스로 구현했습니다. 수강 상태는 localStorage에 저장돼 새로고침해도 유지됩니다.",
    features: [
      "강의 카탈로그 · 카테고리 필터",
      "강의 상세 · 커리큘럼 아코디언 · 미리보기 · 수강평",
      "수강신청 → 내 강의실(진도 표시) 플로우",
      "수강 상태 localStorage 저장",
    ],
    designPoints: [
      {
        title: "정보가 많아도 읽히게",
        body: "모던 인디고 톤과 카드·아코디언으로, 강의 정보가 많아도 한눈에 정리되도록 설계했습니다.",
      },
      {
        title: "탐색부터 수강까지",
        body: "카탈로그 → 상세 → 수강신청 → 내 강의실을 하나의 흐름으로 묶어, 플랫폼처럼 동작합니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Context API", "Vercel"],
    responsive:
      "데스크톱 3열 카탈로그가 모바일에선 1열로, 상세의 사이드 수강카드는 하단으로 자연스럽게 재배치됩니다.",
    responsiveShots: ["/demo/classon/shot-desktop-3.jpg", "/demo/classon/shot-mobile-3.jpg"],
    demoUrl: "/demo/classon",
  },
  {
    slug: "fitness",
    title: "FORGE",
    label: "피트니스",
    category: "fitness",
    contactType: "business",
    summary: "클래스 예약과 멤버십을 갖춘 피트니스 브랜드 사이트",
    thumbnail: "/portfolio/fitness-desktop-3.jpg",
    hero: "/portfolio/fitness-desktop-3.jpg",
    intro:
      "크로스핏·펑셔널·PT를 아우르는 피트니스 브랜드 사이트입니다. 강렬한 다크 톤 위에 클래스 시간표 예약과 멤버십 요금을 인터랙티브하게 담아, 방문자가 바로 예약까지 이어지도록 설계했습니다.",
    features: [
      "주간 클래스 시간표 + 예약",
      "월간/연간 멤버십 요금 토글",
      "코치진·프로그램 소개",
      "무료 체험 예약 동선",
    ],
    designPoints: [
      {
        title: "강렬한 에너지 톤",
        body: "near-black 배경에 라임 액센트와 콘덴스드 타이포로 스포티한 몰입감을 만들었습니다.",
      },
      {
        title: "예약까지 매끄럽게",
        body: "요일 선택 → 클래스 → 예약을 한 흐름으로 묶어 전환 마찰을 줄였습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "데스크톱의 넓은 시간표가 모바일에선 세로로 자연스럽게 재배치됩니다.",
    responsiveShots: ["/portfolio/fitness-desktop-3.jpg", "/portfolio/fitness-mobile-3.jpg"],
    demoUrl: "/demo/fitness",
  },
  {
    slug: "suum",
    title: "SUUM",
    label: "피트니스",
    category: "fitness",
    contactType: "business",
    summary: "여백과 호흡으로 채운 요가·필라테스 스튜디오",
    thumbnail: "/portfolio/suum-desktop.jpg",
    hero: "/portfolio/suum-desktop.jpg",
    intro:
      "도심 속 작은 요가·필라테스 스튜디오 ‘SUUM(숨)’의 브랜드 사이트입니다. 세이지 톤과 섬세한 명조, 넉넉한 여백으로 ‘천천히, 깊게’ 호흡하는 스튜디오의 분위기를 담았습니다. 방문자가 클래스를 둘러보고 시간표에서 원하는 수업을 예약하는 흐름까지 설계했습니다.",
    features: [
      "함께 호흡하는 인터랙티브 브리딩 가이드(들숨·날숨)",
      "요일별 주간 시간표 + 클래스 예약",
      "클래스 소개·멤버십·선생님",
      "차분한 모션과 여백 중심의 에디토리얼 레이아웃",
    ],
    designPoints: [
      {
        title: "여백으로 만드는 고요함",
        body: "세이지 그린과 섬세한 명조, 넉넉한 여백으로 서두르지 않는 스튜디오의 호흡을 화면에 옮겼습니다.",
      },
      {
        title: "브랜드가 되는 인터랙션",
        body: "‘함께 호흡하기’ 브리딩 가이드를 중심에 두어, 정보 전달을 넘어 브랜드 경험 자체를 전합니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "여백과 타이포의 리듬을 유지하면서, 모바일에선 시간표와 클래스가 세로로 편안하게 읽히도록 재배치했습니다.",
    responsiveShots: ["/portfolio/suum-desktop.jpg", "/portfolio/suum-mobile.jpg"],
    demoUrl: "/demo/suum",
  },
  {
    slug: "cafe",
    title: "브루 스탠드",
    label: "카페",
    category: "cafe",
    contactType: "business",
    summary: "브랜드 감성을 그대로 담은 스페셜티 카페 사이트",
    thumbnail: "/showcase.jpg",
    hero: "/demo/cafe/hero.jpg",
    intro:
      "오픈을 앞둔 스페셜티 카페의 온라인 공간입니다. 원두와 공간의 분위기를 사진과 여백으로 전하고, 방문으로 이어지도록 매장 정보를 강조했습니다.",
    features: [
      "카테고리 전환 메뉴판 · 사진 갤러리 라이트박스",
      "원두 온라인 스토어 (장바구니·게스트 체크아웃 데모)",
      "현재 시각 기준 실시간 영업 상태 표시",
      "방문 예약·픽업 주문 폼",
      "브랜드 스토리·인스타그램 피드·오시는 길",
    ],
    designPoints: [
      {
        title: "사진이 주인공인 레이아웃",
        body: "UI 크롬을 뒤로 물리고 원두·공간 사진이 화면을 이끌게 구성했습니다.",
      },
      {
        title: "차분하지만 살아있는 모션",
        body: "히어로 Ken Burns·스팀 모티프·세리프 마퀴·카운트업으로, 카페 톤을 해치지 않는 선에서 생동감을 더했습니다.",
      },
      {
        title: "감성과 정보의 균형",
        body: "분위기만 강조하지 않고 위치·시간·주문 같은 실용 정보를 또렷하게 전달합니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "모바일에서 사진이 시원하게 보이도록 비율과 여백을 조정했습니다. 데스크톱의 넓은 히어로가 모바일에선 세로로 자연스럽게 쌓입니다.",
    responsiveShots: ["/demo/cafe/shot-desktop-2.jpg", "/demo/cafe/shot-mobile-2.jpg"],
    demoUrl: "/demo/cafe",
  },
  {
    slug: "bolt",
    title: "BOLT & BEAN",
    label: "카페",
    category: "cafe",
    contactType: "business",
    summary: "원색과 하드 섀도우로 밀어붙인 네오브루탈 팝 디저트 카페",
    thumbnail: "/portfolio/bolt-desktop.jpg",
    hero: "/portfolio/bolt-desktop.jpg",
    intro:
      "밤 늦게까지 여는 동네 디저트 카페 ‘BOLT & BEAN’의 브랜드 사이트입니다. 원색 색블록·두꺼운 검정 보더·하드 섀도우·청키 타이포로 시끄럽고 달콤한 매장의 에너지를 화면에 그대로 옮겼습니다. 음료를 취향대로 조합하고, 장바구니에 담아 바로 픽업 주문까지 이어지는 흐름을 담았습니다.",
    features: [
      "메뉴·커스텀 음료를 장바구니에 담아 픽업 주문",
      "드링크 빌더 — 베이스·우유·토핑 선택 시 컵·가격 실시간 반영",
      "펀치 카드 로열티 — 눌러서 도장 적립(앱 없이)",
      "색블록 메뉴판 · 청키 마퀴 티커",
    ],
    designPoints: [
      {
        title: "원색 + 하드 섀도우의 팝 무드",
        body: "원색 색블록과 두꺼운 검정 보더, 눌리는 하드 섀도우로 매장의 시끄러운 에너지를 UI 언어로 번역했습니다.",
      },
      {
        title: "노는 맛이 있는 인터랙션",
        body: "드링크 빌더·펀치 카드처럼 ‘만지고 싶은’ 요소로 체류 시간과 재미를 끌어올렸습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    responsive:
      "색블록과 하드 섀도우를 유지하면서, 모바일에선 카드가 세로로 시원하게 쌓이도록 재배치했습니다.",
    responsiveShots: ["/portfolio/bolt-desktop.jpg", "/portfolio/bolt-mobile.jpg"],
    demoUrl: "/demo/bolt",
  },
  {
    slug: "ai-saas",
    title: "AI 업무 자동화 스위트",
    label: "AI SaaS",
    category: "ai-saas",
    contactType: "custom",
    summary: "반복되는 B2B 업무를 AI로 자동화하는 툴 3종",
    thumbnail: "/portfolio/saas-review.jpg",
    hero: "/portfolio/saas-review.jpg",
    intro:
      "리뷰 분석, 제안서 작성, 경영 리포트 — 반복되는 B2B 업무를 AI로 자동화하는 제품 3종을 직접 기획·설계·구현한 프로토타입 모음입니다. 실제 API 연동 전 단계로, 제품의 UX와 데이터 흐름을 완성도 있게 만들었습니다.",
    features: [
      "입력(리뷰·요구사항·데이터) → 산출물 자동 생성 플로우",
      "대시보드·리포트 UI 설계",
      "제품 온보딩·요금 구조",
    ],
    designPoints: [
      {
        title: "복잡한 데이터를 명료하게",
        body: "지표와 리포트를 한눈에 읽히도록 정보 위계와 시각화를 설계했습니다.",
      },
      {
        title: "제품다운 완성도",
        body: "랜딩부터 대시보드까지, 실제 SaaS처럼 자연스러운 흐름으로 구성했습니다.",
      },
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "데스크톱 대시보드를 기준으로, 주요 지표는 모바일에서도 확인 가능하게 재배치했습니다.",
    tools: [
      {
        name: "ReviewMoa",
        desc: "리뷰를 운영 데이터로 — 리뷰를 붙여넣으면 불만·칭찬·개선 액션으로 정리",
        url: "https://reviewmoa-ten.vercel.app/",
        shot: "/portfolio/saas-review.jpg",
        mobileShot: "/portfolio/saas-review-m.jpg",
      },
      {
        name: "Proposal Builder",
        desc: "요구사항을 제안서·견적서로 — 설명만 입력하면 범위·일정·견적 자동 정리",
        url: "https://proposal-builder-ecru-psi.vercel.app/",
        shot: "/portfolio/saas-proposal.jpg",
        mobileShot: "/portfolio/saas-proposal-m.jpg",
      },
      {
        name: "Orria",
        desc: "운영 데이터를 AI 경영 리포트로 — 흩어진 매장 데이터를 리포트로 정리",
        url: "https://orria-sooty.vercel.app/",
        shot: "/portfolio/saas-orria.jpg",
        mobileShot: "/portfolio/saas-orria-m.jpg",
      },
    ],
  },
  {
    slug: "sellmate",
    title: "SellMate",
    label: "AI SaaS",
    category: "ai-saas",
    contactType: "custom",
    summary: "키워드만 넣으면 '이 상품 팔릴까'를 AI가 분석하는 셀러 도구",
    thumbnail: "/portfolio/sellmate-desktop.jpg",
    hero: "/portfolio/sellmate-desktop.jpg",
    intro:
      "이커머스 셀러를 위한 AI 상품 분석 도구입니다. 키워드 하나로 시장성·수익성·성장성을 점수화하고, 실행 계획과 엑셀 리포트까지 만들어 '팔지 말지'를 데이터로 판단하도록 돕습니다. 직접 기획·설계·구현한 개인 프로젝트입니다.",
    features: [
      "키워드 → 시장성·수익성·성장성 점수화(Opportunity Score)",
      "네이버 실시간 데이터 기반 시장 분석",
      "5가지 분석 · 4종 실행 가이드",
      "30초 분석 · 엑셀 리포트 다운로드",
    ],
    designPoints: [
      {
        title: "복잡한 판단을 점수 하나로",
        body: "여러 지표를 Opportunity Score로 압축해, 셀러가 한눈에 의사결정하도록 시각화했습니다.",
      },
      {
        title: "분석에서 실행까지",
        body: "분석으로 끝내지 않고 실행 계획·엑셀 템플릿으로 연결해 바로 써먹을 수 있게 했습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "데스크톱 대시보드를 기준으로, 핵심 점수는 모바일에서도 바로 보이도록 재배치했습니다.",
    responsiveShots: ["/portfolio/sellmate-desktop.jpg", "/portfolio/sellmate-mobile.jpg"],
    demoUrl: "https://sell-mate-vn7r.vercel.app/",
  },
  {
    slug: "game",
    title: "Weird Arcade",
    label: "게임",
    category: "game",
    contactType: "custom",
    summary: "작고 이상한 웹게임이 모이는 아케이드 게임 허브",
    thumbnail: "/portfolio/game-desktop.jpg",
    hero: "/portfolio/game-desktop.jpg",
    intro:
      "직접 만든 웹게임들을 한곳에 모은 아케이드형 게임 허브입니다. 레트로 아케이드 감성의 네온 UI로 게임 목록·개발기·리소스를 하나의 세계관으로 묶었습니다. 실제 운영 중인 프로젝트입니다.",
    features: [
      "게임 목록(아케이드) 큐레이션",
      "개발기 DEVLOGS 아카이브",
      "리소스 섹션",
      "네온 아케이드 인터랙션",
    ],
    designPoints: [
      {
        title: "네온 아케이드 무드",
        body: "핑크·시안 네온 글로우와 다크 배경, 모노스페이스 타이포로 언더그라운드 게임 실험실 분위기를 만들었습니다.",
      },
      {
        title: "세계관이 있는 UI",
        body: "SECTOR·BOOT, INSERT COIN 같은 아케이드 문법을 UI 곳곳에 녹여 몰입감을 더했습니다.",
      },
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "데스크톱의 넓은 네온 히어로가 모바일에선 세로로 시원하게 쌓입니다.",
    responsiveShots: ["/portfolio/game-desktop.jpg", "/portfolio/game-mobile-2.jpg"],
    demoUrl: "https://weird-arcade.vercel.app/",
  },
  {
    slug: "jurini",
    title: "주리니코치",
    label: "재테크",
    category: "finance",
    contactType: "custom",
    summary: "초보 투자자에게 '뭘 살지'를 알려주는 ETF 코치",
    thumbnail: "/portfolio/jurini-desktop.jpg",
    hero: "/portfolio/jurini-desktop.jpg",
    intro:
      "어려운 차트·분석 대신 '매달 뭘 얼마나 살지'만 딱 알려주는 초보 투자자용 ETF 코치입니다. 5개 질문으로 맞춤 포트폴리오를 만들고, 월간 투자 계획·포트폴리오 점검·리밸런싱까지 쉬운 말로 안내합니다. 개인 프로젝트입니다.",
    features: [
      "5개 질문으로 맞춤 ETF 포트폴리오 생성",
      "매달 뭘 얼마나 살지 월간 투자 계획",
      "현재 비중 점검 · 쉬운 리밸런싱 안내",
      "로그인 없이 3분이면 완성",
    ],
    designPoints: [
      {
        title: "숫자 공포를 줄이는 톤",
        body: "차트 대신 '할 것'만 남기고, 밝은 블루로 신뢰감 있게 정리해 초보의 진입장벽을 낮췄습니다.",
      },
      {
        title: "3분이면 끝나는 온보딩",
        body: "5문항 한 흐름으로 결과까지 빠르게 이어, 이탈 없이 포트폴리오를 받게 했습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "질문에 답하며 진행하는 흐름이라, 모바일 세로에서 한 문항씩 편하게 넘어가도록 다듬었습니다.",
    responsiveShots: ["/portfolio/jurini-desktop.jpg", "/portfolio/jurini-mobile.jpg"],
    demoUrl: "https://jurini-coach.vercel.app",
  },
  {
    slug: "ajae",
    title: "아재 테스트",
    label: "미니 앱",
    category: "toy",
    contactType: "custom",
    summary: "신조어·밈 단어로 '아재력'을 측정하는 미니 퀴즈",
    thumbnail: "/portfolio/ajae-desktop.jpg",
    hero: "/portfolio/ajae-desktop.jpg",
    intro:
      "요즘 신조어·줄임말·밈 단어의 뜻을 맞히며 '아재력'을 확인하는 미니 퀴즈입니다. 108문항 풀에서 매 회차 10문제를 랜덤 출제해 다시 풀어도 지루하지 않게 만들었습니다. 재미로 만든 개인 토이 프로젝트입니다.",
    features: [
      "108문항 중 매 회차 10문제 랜덤 출제",
      "뜻 맞히기·빈칸·상황·OX 등 다양한 유형",
      "점수 기반 아재력 결과",
      "가볍게 즐기는 원페이지 플로우",
    ],
    designPoints: [
      {
        title: "다크 + 옐로우 대비",
        body: "검은 배경에 옐로우 포인트로 시선을 CTA에 모으고, 퀴즈다운 경쾌한 무드를 냈습니다.",
      },
      {
        title: "랜덤 출제로 재방문 유도",
        body: "매번 다른 문제가 나오게 해, 한 번 하고 끝나지 않는 반복 재미를 설계했습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "한 손으로 즐기는 콘텐츠라 모바일 세로 화면을 기준으로 다듬었습니다.",
    responsiveShots: ["/portfolio/ajae-desktop.jpg", "/portfolio/ajae-mobile.jpg"],
    demoUrl: "https://ajae-test.vercel.app/",
  },
  {
    slug: "factbomb",
    title: "얼굴팩폭 AI",
    label: "미니 앱",
    category: "toy",
    contactType: "custom",
    summary: "사진 속 첫인상·사진빨을 냉정하게 분석하는 재미용 툴",
    thumbnail: "/portfolio/factbomb-desktop.jpg",
    hero: "/portfolio/factbomb-desktop.jpg",
    intro:
      "얼굴 사진을 올리면 첫인상·사진빨·호감 포인트를 분석해주는 재미용 웹앱입니다. 정확도를 높이도록 촬영 가이드(정면·밝은 곳·한 명)를 안내하고, 결과를 읽기 좋게 정리했습니다. 개인 토이 프로젝트입니다.",
    features: [
      "드래그앤드롭 사진 업로드 (jpg·png·webp)",
      "첫인상·사진빨·호감 포인트 분석 결과",
      "결과 정확도를 높이는 촬영 가이드",
      "가볍게 공유하기 좋은 결과 화면",
    ],
    designPoints: [
      {
        title: "다크 + 핑크 무드",
        body: "검은 배경에 핑크 포인트로 '팩폭'다운 위트를, 카드형 결과로 가독성을 잡았습니다.",
      },
      {
        title: "업로드 실패를 줄이는 가이드",
        body: "좋은 사진·피해야 할 사진을 미리 안내해 결과 품질과 만족도를 함께 높였습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "사진을 바로 올리는 흐름이라 모바일에서 업로드 영역을 크게 배치했습니다.",
    responsiveShots: ["/portfolio/factbomb-desktop.jpg", "/portfolio/factbomb-mobile.jpg"],
    demoUrl: "https://face-factbomb.vercel.app/",
  },
  {
    slug: "gyeol",
    title: "오늘의 결",
    label: "미니 앱",
    category: "toy",
    contactType: "custom",
    summary: "사주를 오늘의 선택으로 — 바로 써먹는 조언 앱",
    thumbnail: "/portfolio/gyeol-desktop.jpg",
    hero: "/portfolio/gyeol-desktop.jpg",
    intro:
      "어려운 사주 풀이 대신, 오늘 바로 써먹을 수 있는 조언으로 바꿔주는 사주 기반 웹앱입니다. '나 사용설명서·오늘의 액션 카드·AI 고민 상담'으로 나눠, 로그인 없이 30초 만에 시작할 수 있게 만들었습니다. 재미로 만든 개인 토이 프로젝트입니다.",
    features: [
      "나 사용설명서 — 성향·관계 방식 정리",
      "오늘의 액션 카드 — 할 것/피할 것 안내",
      "AI 고민 상담 — 연애·일·돈·관계",
      "로그인 없이 30초 만에 시작",
    ],
    designPoints: [
      {
        title: "다크 + 퍼플 무드",
        body: "사주 특유의 신비로운 분위기를 검은 배경 위 보라 포인트로 담되, 과하지 않게 정돈했습니다.",
      },
      {
        title: "사주를 '조언'으로 번역",
        body: "명리 용어 대신 오늘 바로 실행할 액션으로 바꿔, 진입장벽을 낮추고 재미를 높였습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "처음부터 모바일 세로 화면을 기준으로 설계해, 한 손으로 술술 넘어가도록 다듬었습니다.",
    responsiveShots: ["/portfolio/gyeol-desktop.jpg", "/portfolio/gyeol-mobile.jpg"],
    demoUrl: "https://today-gyeol.vercel.app/",
  },
  {
    slug: "momeokjing",
    title: "모먹징",
    label: "미니 앱",
    category: "toy",
    contactType: "custom",
    summary: "위치 기반으로 '뭐 먹지'를 해결해주는 맛집 추천 앱",
    thumbnail: "/portfolio/momeokjing-desktop.jpg",
    hero: "/portfolio/momeokjing-desktop.jpg",
    intro:
      "'뭐 먹지'를 대신 정해주는 위치 기반 맛집 추천 앱입니다. 현재 위치나 주소로 가까운 곳을 찾아 추천하고, 방문 기록과 즐겨찾기로 다음 선택까지 이어지게 했습니다. 개인 프로젝트입니다.",
    features: [
      "현재 위치·주소 기반 주변 추천",
      "방문 기록 저장",
      "즐겨찾기 관리",
      "홈·기록·즐겨찾기 하단 탭 구조",
    ],
    designPoints: [
      {
        title: "고민 시간을 줄이는 원탭 추천",
        body: "위치만 잡으면 곧장 추천으로 이어져, 매번 반복되는 '뭐 먹지' 결정 피로를 줄였습니다.",
      },
      {
        title: "앱 같은 모바일 UX",
        body: "하단 탭 내비게이션으로 네이티브 앱에 가까운 사용감을 냈습니다.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    responsive:
      "모바일 앱처럼 하단 탭을 두고, 한 손 사용을 기준으로 설계했습니다.",
    responsiveShots: ["/portfolio/momeokjing-desktop.jpg", "/portfolio/momeokjing-mobile.jpg"],
    demoUrl: "https://momeokjing-5nug.vercel.app/",
  },
];

/** 공개 케이스(draft 제외). 목록·통계·사이트맵·상세 라우팅의 정본. */
export const publishedPortfolio: PortfolioCase[] = portfolio.filter(
  (c) => !c.draft,
);

/** 대표 포트폴리오 3종(Home 노출용, 03-2). 플래그십(커머스·플랫폼) + 실제 게임. */
const FEATURED_SLUGS = ["fashion", "class-platform", "game"];
export const featuredPortfolio: PortfolioCase[] = FEATURED_SLUGS.map(
  (s) => publishedPortfolio.find((c) => c.slug === s),
).filter((c): c is PortfolioCase => Boolean(c));

/** slug로 케이스 조회. */
export function getCaseBySlug(slug: string): PortfolioCase | undefined {
  return portfolio.find((c) => c.slug === slug);
}

/** 이전/다음 케이스(03-6 PrevNext). 공개 케이스 기준, 첫/마지막은 undefined. */
export function getAdjacentCases(slug: string): {
  prev?: PortfolioCase;
  next?: PortfolioCase;
} {
  const i = publishedPortfolio.findIndex((c) => c.slug === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? publishedPortfolio[i - 1] : undefined,
    next: i < publishedPortfolio.length - 1 ? publishedPortfolio[i + 1] : undefined,
  };
}
