// SSOT S-4 문의 유형 정본(05-development-spec). option value는 소문자 4종 고정.
// 표시 라벨은 S-4 정본(11-review-checklist P1 통일 결정).

export const CONTACT_TYPES = ["landing", "business", "custom", "etc"] as const;

export type ContactType = (typeof CONTACT_TYPES)[number];

/** 문의 유형 표시 라벨(S-4 정본). */
export const CONTACT_TYPE_LABELS: Record<ContactType, string> = {
  landing: "랜딩페이지",
  business: "기업·병원·카페",
  custom: "맞춤 개발(쇼핑몰·AI·관리자)",
  etc: "기타",
};

/** 셀렉트 옵션용 배열(value/label). */
export const CONTACT_TYPE_OPTIONS = CONTACT_TYPES.map((value) => ({
  value,
  label: CONTACT_TYPE_LABELS[value],
}));

/** `?type=` 쿼리값 검증. 유효하지 않으면 undefined(미선택 처리, S-4 defensive). */
export function parseContactType(value: unknown): ContactType | undefined {
  return CONTACT_TYPES.includes(value as ContactType)
    ? (value as ContactType)
    : undefined;
}
