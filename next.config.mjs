/** @type {import('next').NextConfig} */
const nextConfig = {
  // 상위(홈) 디렉토리의 stray 락파일 대신 이 프로젝트를 루트로 고정.
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // MVP: 없음. 필요 시 구 slug → 신 slug 매핑만(05-4-6).
    return [];
  },
};

export default nextConfig;
