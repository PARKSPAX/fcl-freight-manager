# WMS 연동 가이드

이 문서함은 **레이아웃과 데이터를 분리**하도록 설계되어, WMS(화물관리 시스템)가 어떤 기술 스택이든 연결할 수 있습니다. WMS는 "서식코드 + 데이터 JSON"만 넘기면 통일된 서식의 문서(HTML/PDF)를 돌려받습니다.

## 연동 방식 3가지

### 1) 같은 Node.js 프로세스에서 직접 호출 (가장 간단)
WMS 백엔드가 Node.js(Express/Next.js/NestJS 등)라면 엔진을 직접 import:

```js
import { renderToHtml, renderToPdf } from "pax-solution-document-templates/renderer/engine.js";

// WMS의 선적/BL 레코드에서 데이터를 구성
const data = mapShipmentToIsf(shipment);   // 아래 field-mapping.md 참고

const html = renderToHtml("isf-worksheet", data);       // 미리보기
const pdf  = await renderToPdf("isf-worksheet", data);   // 발급 (PDF Buffer)
res.type("application/pdf").send(pdf);
```

### 2) 마이크로서비스(REST)로 분리 (스택 무관 - Python/Java WMS 권장)
이 저장소를 문서발급 전용 서비스로 띄우고, WMS는 HTTP로 호출합니다.
아래는 최소 서버 예시입니다(`renderer/server.example.js`로 복사해 사용).

```js
import http from "node:http";
import { renderToPdf } from "./engine.js";

http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url.startsWith("/render/")) {
    const key = req.url.split("/")[2];
    let body = "";
    req.on("data", (c) => (body += c));
    req.on("end", async () => {
      try {
        const pdf = await renderToPdf(key, JSON.parse(body));
        res.writeHead(200, { "Content-Type": "application/pdf" });
        res.end(pdf);
      } catch (e) {
        res.writeHead(400).end(e.message);
      }
    });
  } else res.writeHead(404).end();
}).listen(8080);
```

WMS(Python 예):
```python
import requests
pdf = requests.post("http://doc-svc:8080/render/isf-worksheet", json=data).content
```

### 3) 배치/CLI 호출
WMS가 파일 기반으로 연동한다면 CLI를 그대로 사용:
```bash
node renderer/render.js isf-worksheet ./data/PAXLS2406010.json --pdf -o ./out/PAXLS2406010.pdf
```

## 데이터 준비 규칙

1. **서식코드**: `isf-worksheet`, `reason-statement`, `notice`, `power-of-attorney`, `usage-description` 중 하나.
2. **필드**: 각 서식의 `schemas/<코드>.schema.json` 준수. 발급 전 `validate.js`로 검증 권장.
3. **공통 메타**(선택): `meta.documentNo`(문서번호), `meta.issueDate`(발급일). 생략 시 발급일은 오늘 날짜.
4. **발급주체**: `config/company.json`에서 자동 주입되므로 데이터에 회사 정보를 넣을 필요 없음.
5. **여러 줄 텍스트**: 주소 등은 `\n`으로 줄바꿈(예: ISF의 manufacturer).

## WMS 데이터 → 서식 매핑 지점

WMS가 이미 보유한 필드를 최대한 재사용하도록 설계했습니다. 대표 매핑:

| WMS 데이터 | 사용 서식/필드 |
|-----------|----------------|
| House B/L 번호 | ISF `houseBL`, 용도설명서 `blNo` |
| 선명/항차, 컨테이너, POL/POD, ETD/ETA | ISF `vesselVoyage`/`containerNo`/`portOfLoading`/… |
| 수입자(수하인) 정보 | ISF `importerConsignee`, 용도설명서 `importer` |
| 신고번호/신고일 | 사유서 `declarationNo`/`declarationDate` |
| 화주 목록 | 안내문 `recipient` |

전체 필드 목록은 [field-mapping.md](field-mapping.md) 참고.

## 확장 (새 서식 추가)

1. `templates/<코드>.hbs` 템플릿 작성 (`{{> letterhead}}`, `{{> footer}}` 포함)
2. `schemas/<코드>.schema.json` 필드 정의
3. `samples/<코드>.json` 예시 데이터
4. `renderer/registry.js`에 항목 등록

레지스트리에 등록하면 CLI/엔진/검증기가 자동 인식합니다.
