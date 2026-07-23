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
};

export const TEMPLATE_KEYS = Object.keys(REGISTRY);
