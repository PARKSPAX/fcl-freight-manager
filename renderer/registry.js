// 서식 레지스트리: 서식 코드 → 템플릿/스키마/샘플 매핑.
// WMS는 이 코드값(key)으로 원하는 문서를 지정합니다.
export const REGISTRY = {
  "isf-worksheet": {
    labelKr: "ISF 워크시트",
    labelEn: "ISF (10+2) Worksheet",
    template: "templates/isf-worksheet.hbs",
    schema: "schemas/isf-worksheet.schema.json",
    sample: "samples/isf-worksheet.json",
  },
  "reason-statement": {
    labelKr: "사유서",
    labelEn: "Reason Statement",
    template: "templates/reason-statement.hbs",
    schema: "schemas/reason-statement.schema.json",
    sample: "samples/reason-statement.json",
  },
  "notice": {
    labelKr: "안내문(공문)",
    labelEn: "Notice",
    template: "templates/notice.hbs",
    schema: "schemas/notice.schema.json",
    sample: "samples/notice.json",
  },
  "power-of-attorney": {
    labelKr: "위임장",
    labelEn: "Power of Attorney",
    template: "templates/power-of-attorney.hbs",
    schema: "schemas/power-of-attorney.schema.json",
    sample: "samples/power-of-attorney.json",
  },
  "usage-description": {
    labelKr: "용도설명서",
    labelEn: "Usage Description",
    template: "templates/usage-description.hbs",
    schema: "schemas/usage-description.schema.json",
    sample: "samples/usage-description.json",
  },
  "loi-telex-release": {
    labelKr: "LOI - 텔렉스 릴리즈",
    labelEn: "LOI for Telex Release",
    template: "templates/loi-telex-release.hbs",
    schema: "schemas/loi.schema.json",
    sample: "samples/loi-telex-release.json",
  },
  "loi-email-release": {
    labelKr: "LOI - 이메일 릴리즈",
    labelEn: "LOI for E-mail Release",
    template: "templates/loi-email-release.hbs",
    schema: "schemas/loi.schema.json",
    sample: "samples/loi-email-release.json",
  },
  "loi-obl-surrender": {
    labelKr: "LOI - 원본 B/L 회수→텔렉스",
    labelEn: "LOI for OBL Surrender to Telex",
    template: "templates/loi-obl-surrender.hbs",
    schema: "schemas/loi.schema.json",
    sample: "samples/loi-obl-surrender.json",
  },
  "loi-bl-amendment": {
    labelKr: "LOI - B/L 정정",
    labelEn: "LOI for B/L Amendment",
    template: "templates/loi-bl-amendment.hbs",
    schema: "schemas/loi.schema.json",
    sample: "samples/loi-bl-amendment.json",
  },
  "reefer-booking": {
    labelKr: "Reefer 부킹표(PTI)",
    labelEn: "Reefer Booking Table",
    template: "templates/reefer-booking.hbs",
    schema: "schemas/reefer-booking.schema.json",
    sample: "samples/reefer-booking.json",
  },
};

export const TEMPLATE_KEYS = Object.keys(REGISTRY);
