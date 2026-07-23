# 팍스솔루션 서식문서함 (PAX Solution Document Templates)

팍스솔루션㈜에서 발급하는 각종 서식문서를 **하나의 표준 양식(레터헤드·폰트·표 규칙)**으로 통일하여 발급하기 위한 템플릿 시스템입니다.

- **레이아웃(템플릿)과 데이터(필드)를 분리** → 값만 넣으면 통일된 서식으로 문서가 나옵니다.
- **언어 중립 구조**(HTML 템플릿 + JSON 스키마) → 나중에 **WMS(화물관리 시스템)** 스택이 무엇이든 붙일 수 있습니다.
- 산출물: **HTML**(미리보기·화면) 및 **PDF**(발급·인쇄).

## 지원 서식 (15종)

| 서식코드 | 문서명 | 용도 |
|----------|--------|------|
| `isf-worksheet` | ISF (10+2) Worksheet | 미국향 수출 보안신고 |
| `reason-statement` | 사유서 | 세관 제출용 정정·소명 공문 |
| `notice` | 안내문(공문) | 화주 대상 요율 인상 등 안내 |
| `power-of-attorney` | 위임장 | 통관고유부호·해외거래처부호 등록 위임 (별지 제7호서식) |
| `usage-description` | 용도설명서 | 세관 제출용 품목 용도 설명 |
| `loi-telex-release` | LOI - Telex Release | 텔렉스 릴리즈 요청 보상장 |
| `loi-email-release` | LOI - E-mail Release | 이메일 릴리즈 요청 보상장 (Evergreen 등) |
| `loi-obl-surrender` | LOI - OBL Surrender→Telex | 원본 B/L 회수 후 텔렉스 릴리즈 |
| `loi-bl-amendment` | LOI - B/L Amendment | B/L 정정 요청 보상장 |
| `reefer-booking` | Reefer Booking Table | 냉동 컨테이너 부킹·온도 설정(PTI) |
| `shipping-certificate` | Shipping Certificate | 선사 발행 선적증명서 (ONE 등) |
| `commercial-invoice` | Commercial Invoice | 상업송장 |
| `packing-list` | Packing List | 포장명세서 |
| `proforma-invoice` | Proforma Invoice | 견적송장 |
| `sales-contract` | Sales Contract | 매매계약서 |

> **LOI(보상장) 참고**: 선사별 법적 보상 문구는 원문을 보존합니다. 레터헤드·선적정보표·서명란만
> 통일하고, 약관 본문은 각 서식에 내장(필요 시 `loi.clauses`로 대체 가능)됩니다.
> 4종 LOI는 공통 스키마 `schemas/loi.schema.json`을 사용합니다.

## 디렉터리 구조

```
config/company.json        발급주체(팍스솔루션) 공통 정보 - 로고/직인/주소 한 곳에서 관리
templates/                 서식별 HTML 템플릿(Handlebars) + 공통 레터헤드/푸터/스타일
  _partials/               letterhead.hbs, footer.hbs (전 서식 공유)
  styles/document.css      통일 디자인 규칙 (A4/폰트/표) - 이 파일 하나로 룩앤필 통일
schemas/                   서식별 입력 필드 정의(JSON Schema) - WMS 연동 규격
samples/                   실제 선적건 기반 예시 데이터
renderer/                  렌더링 엔진 + CLI (Node.js)
docs/                      필드 매핑표, WMS 연동 가이드
```

## 빠른 시작

```bash
npm install

# 전체 서식 샘플을 HTML로 렌더링 → dist/
npm run render:all

# PDF까지 (Chromium 필요)
node renderer/render-samples.js --pdf

# 개별 발급: 서식코드 + 데이터파일
node renderer/render.js reason-statement samples/reason-statement.json --pdf -o dist/사유서.pdf

# 데이터 정합성 검증
node renderer/validate.js isf-worksheet samples/isf-worksheet.json

# 서식 목록 확인
node renderer/render.js --list
```

### PDF 생성 참고
PDF는 [Playwright](https://playwright.dev)의 Chromium으로 생성합니다.
- 브라우저 경로를 지정하려면 환경변수 `PLAYWRIGHT_CHROMIUM_PATH`를 사용하세요.
  ```bash
  export PLAYWRIGHT_CHROMIUM_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome
  ```
- HTML만 필요하면 Playwright 없이도 동작합니다(`--pdf` 미사용).

## 발급주체 정보 설정

`config/company.json`에서 팍스솔루션의 실제 주소·연락처·사업자번호를 입력하고,
로고(`assets/logo.png`)·직인(`assets/seal.png`) 이미지를 넣으면 전 서식에 자동 반영됩니다.

## WMS 연동

WMS는 서식코드와 스키마에 맞는 JSON만 전달하면 됩니다. 자세한 방법은
[docs/wms-integration.md](docs/wms-integration.md), 필드 매핑은
[docs/field-mapping.md](docs/field-mapping.md)를 참고하세요.

```js
import { renderToHtml, renderToPdf } from "./renderer/engine.js";

const pdfBuffer = await renderToPdf("isf-worksheet", wmsData); // → PDF Buffer
```
