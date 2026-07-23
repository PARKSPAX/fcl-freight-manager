# 서식별 필드 매핑표

각 서식의 데이터 필드 전체 목록입니다. WMS에서 이 구조로 JSON을 구성하세요.
정식 규격은 `schemas/<코드>.schema.json`이며, 실제 값 예시는 `samples/<코드>.json`입니다.

공통 메타(모든 서식): `meta.documentNo`(문서번호, 선택), `meta.issueDate`(발급일, 생략 시 오늘).
발급주체 정보는 `config/company.json`에서 자동 주입됩니다.

---

## 1. `isf-worksheet` — ISF (10+2) Worksheet

| 필드 | 설명 |
|------|------|
| `isf.manufacturer` | 제조자 명/주소 (Box 1) |
| `isf.seller` | 판매자 명/주소 (Box 2) |
| `isf.buyer` | 구매자 명/주소 (Box 3) |
| `isf.shipTo` | 인도처 명/주소 (Box 4) |
| `isf.stuffingLocation` | 컨테이너 적입지 (Box 5) |
| `isf.consolidator` | 혼재업자 (Box 6) |
| `isf.importerConsignee` | 수입자/수하인 명/주소 (Box 7) |
| `isf.masterBL` / `isf.scacMaster` | Master B/L 번호 / SCAC |
| `isf.houseBL` / `isf.scacAmsHbl` | House B/L 번호 / SCAC & AMS HBL |
| `isf.invoiceNo` / `isf.incoterms` | 인보이스 번호 / 인코텀즈 |
| `isf.vesselVoyage` / `isf.containerNo` | 선명·항차 / 컨테이너 |
| `isf.portOfLoading` / `isf.dateOfDeparture` | 선적항 / 출항일 |
| `isf.finalDestination` / `isf.dateOfArrival` | 최종도착지 / 도착일 |
| `isf.items[]` | 품목: `poNo`, `packageNo`, `partNo`, `htsNo`, `countryOfOrigin`, `description` |
| `isf.prepared` | 작성정보: `by`, `date`, `email`, `phone` |

## 2. `reason-statement` — 사유서

| 필드 | 설명 |
|------|------|
| `statement.recipient` | 수신 (예: 부산세관) |
| `statement.sender` / `statement.senderEn` | 발신(한/영), 미지정 시 회사명 |
| `statement.title` | 제목 |
| `statement.declarationNo` / `statement.declarationDate` | 신고번호 / 신고일 |
| `statement.body` | 내용 본문 |
| `statement.attachments` | 첨부파일 설명 |
| `statement.date` | 작성일 |

## 3. `notice` — 안내문(공문)

| 필드 | 설명 |
|------|------|
| `notice.recipient` | 수신 (예: 화주제위) |
| `notice.sender` / `notice.senderKr` | 발신, 미지정 시 회사명 |
| `notice.title` | 제목 |
| `notice.greeting` | 인사말 (선택) |
| `notice.body` | 본문 |
| `notice.beforeListNote` | `<아래>` 앞 추가 문단 (선택) |
| `notice.items[]` | `<아래>` 항목: `label`, `value` (적용대상/항목/금액/시기 등) |
| `notice.closing` | 맺음말 |
| `notice.date` | 발신일 |

## 4. `power-of-attorney` — 위임장

| 필드 | 설명 |
|------|------|
| `poa.principal` | 위임인: `companyNameKr`, `ceoName`, `bizRegNo`, `residentRegNo`, `phone`, `hp` |
| `poa.delegation` | 위임사항 체크(불리언): `newCustomsCode`, `changeCustomsCode`, `successionCustomsCode`, `newOverseasCode`, `changeOverseasCode` |
| `poa.infoAccessConsent` | 행정정보 공동이용 열람 동의 (불리언) |
| `poa.customsBroker` | 관세사: `company`, `name`, `phone` |
| `poa.date` | 위임일 |

## 5. `usage-description` — 용도설명서

| 필드 | 설명 |
|------|------|
| `usage.productNameKr` / `usage.productNameEn` | 품명(국문/영문) |
| `usage.spec` | 규격 |
| `usage.manufacturer` | 제조국/제조자 |
| `usage.importer` | 수입자: `company`, `bizNo` |
| `usage.contact` | 담당자: `name`, `dept`, `phone` |
| `usage.blNo` | B/L No |
| `usage.functionUsage` | 기능 및 용도 |
| `usage.photoDataUri` | 품목 사진 data URI (선택) |
| `usage.signer` / `usage.date` | 확인자 / 작성일 |

---

## 6~9. `loi-*` — 보상장 4종 (공통 스키마 `loi`)

`loi-telex-release`, `loi-email-release`, `loi-obl-surrender`, `loi-bl-amendment`는 하나의 `loi` 객체를 공유합니다.
서명란의 회사명/주소/전화는 미지정 시 `config/company.json`에서 자동 주입됩니다.

**공통(모든 LOI)**
| 필드 | 설명 |
|------|------|
| `loi.carrier` | 수신 선사명 (To:) |
| `loi.date` | 작성일 |
| `loi.shipper` | 송하인 |
| `loi.signer` | 서명자: `companyName`, `companyAddress`, `name`, `title`, `tel` |

**telex / email release / amendment 공용**
| 필드 | 설명 |
|------|------|
| `loi.vesselVoyage`, `loi.blNo` | 선명·항차 / B/L 번호 |
| `loi.portOfLoading`, `loi.portOfDischarge` | 선적항 / 양하항 |
| `loi.consignee`, `loi.notifyParty` | 수하인 / 통지처 |
| `loi.containerGoods` | 컨테이너 번호 / 품명 |

**telex-release 전용**: `loi.releaseTo{consignee,address,contact,tel}`, `loi.clauses[]`(약관 대체), `loi.governingLaw`
**obl-surrender 전용**: `loi.ship`, `loi.voyage`, `loi.cargo`, `loi.deliveryPort`, `loi.presentedAt`, `loi.releaseToConsignee`
**bl-amendment 전용**: `loi.currentOnBL`(정정 전), `loi.amendmentRequested`(정정 요청)

## 10. `reefer-booking` — Reefer Booking Table (PTI)

| 필드 | 설명 |
|------|------|
| `reefer.bookingNo` / `reefer.remarksBookingNo` | 부킹 번호 / 비고 |
| `reefer.vslVoy` | 선명/항차 |
| `reefer.shipper` / `reefer.forwarder` | 화주 / 포워더(미지정 시 회사명) |
| `reefer.pickupCY` | 반출 CY |
| `reefer.polPotPod` | POL / POT / POD |
| `reefer.pickupDate` / `reefer.pickupTime` | 픽업 일자 / 시간대 |
| `reefer.trucker` | 운송사 |
| `reefer.sizeType` | 규격/타입 (예: 40RH / 12) |
| `reefer.temperature` | 설정 온도/단위 (예: -25'C) |
| `reefer.ventilation` | 개방율(VENT)/단위 |
| `reefer.remark` | 비고 |

---

## 11. `shipping-certificate` — 선적증명서

| 필드 | 설명 |
|------|------|
| `cert.issueDate` | 발행일 |
| `cert.blNo` | B/L 번호 |
| `cert.vesselVoyage` | 선명/항차 |
| `cert.portOfLoading` / `cert.portOfDischarge` / `cert.placeOfDelivery` | 선적항 / 양하항 / 인도지 |
| `cert.shippedOnBoardDate` | 본선적재일 |
| `cert.certifyText` | 선사 인증 사항 |
| `cert.freeTime` | Free time DEM/DET |
| `cert.customerReference` | 화주 참조사항 (LC No 등) |
| `cert.issuer` / `cert.issuerTitle` | 발행자 / 직책 (미지정 시 ONE / Manager) |

## 12·13. `commercial-invoice` / `packing-list` — 상업송장 / 포장명세서

두 서식은 당사자·선적 정보 구조가 동일합니다 (`invoice.*` / `packing.*`).

| 필드 | 설명 |
|------|------|
| `shipper`, `consignee`, `buyer` | 송하인 / 수하인 / 구매자(미지정 시 SAME AS CONSIGNEE) |
| `invoiceNoDate`, `departureDate`, `vesselVoyage` | 송장번호·일자 / 출항일 / 선명·항차 |
| `from`, `to`, `otherReference` | 출발지 / 도착지 / 기타참조 |
| `items[]` | 상업송장: `mark,description,quantity,unitPrice,amount,grossWeight,measurement`<br>포장명세서: `mark,description,quantity,netWeight,grossWeight,measurement` |
| `total` | 합계 (수량/금액/중량/용적) |
| `containerSeal`, `signedBy` | 컨테이너·씰 번호 / 서명자(미지정 시 회사명) |
| `invoice.terms` | (상업송장) 가격조건 |

## 14. `proforma-invoice` — 견적송장

| 필드 | 설명 |
|------|------|
| `proforma.to` / `proforma.date` / `proforma.poNo` | 수신처 / 발행일 / P.O 번호 |
| `proforma.items[]` | `description, quantity, unitPrice, amount` |
| `proforma.total` | 합계 (quantity, amount) |
| `proforma.priceTerms` | 가격조건 |
| `proforma.terms[]` | 결제/거래 조건 항목 (배열) |
| `proforma.bank` | 은행: `accountName, bankName, branch, swift, accountNumber` |
| `proforma.acceptedBy` | 승인자 (미지정 시 회사명) |

## 15. `sales-contract` — 매매계약서

| 필드 | 설명 |
|------|------|
| `contract.buyer` / `contract.date` / `contract.contractNo` | 구매자 / 계약일 / 계약번호 |
| `contract.items[]` | `description, quantity, unitPrice, amount` |
| `contract.total` | 합계 (quantity, amount) |
| `contract.terms` | `payment, shipmentDate, portOfLoading, portOfDestination, packing, transshipment, partialShipment, other` |
| `contract.bank` | 은행 정보 (proforma와 동일 구조) |
