"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  /** 폴백 시 표시할 라벨(유형 등). */
  label?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}

// 03-11-9 이미지 폴백: src 없거나 로드 실패 시 브랜드 컬러 블록 + 라벨(깨진 아이콘 금지).
// 실제 이미지 파일이 준비되면 next/image로 정상 표시, 실패 시 자동 폴백.
export function ImageWithFallback({
  src,
  alt,
  label,
  sizes = "100vw",
  className,
  priority,
}: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);
  const showFallback = !src || failed;

  return (
    <div className={cn("relative overflow-hidden bg-neutral-100", className)}>
      {showFallback ? (
        <div className="flex h-full w-full items-center justify-center">
          <span className="text-caption text-neutral-400">
            {label ? `${label} · 미리보기 준비 중` : "미리보기 준비 중"}
          </span>
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
