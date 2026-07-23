#!/usr/bin/env node
// 선택: 문서발급 마이크로서비스 예시 (스택 무관 WMS 연동용).
// 실행: node renderer/server.example.js  (기본 포트 8080, PORT 환경변수로 변경)
//
//   POST /render/<서식코드>?format=pdf|html   body: 서식 데이터 JSON
//   GET  /templates                            지원 서식 목록
//
// 운영 배포 시 인증/HTTPS/요청크기 제한 등을 추가하세요. 이 파일은 참고용 최소 구현입니다.
import http from "node:http";
import { renderToHtml, renderToPdf } from "./engine.js";
import { REGISTRY, TEMPLATE_KEYS } from "./registry.js";

const PORT = process.env.PORT || 8080;

function readBody(req) {
  return new Promise((resolve, reject) => {
    let b = "";
    req.on("data", (c) => (b += c));
    req.on("end", () => resolve(b));
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === "GET" && url.pathname === "/templates") {
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify(TEMPLATE_KEYS.map((k) => ({ code: k, ...REGISTRY[k] }))));
    }

    if (req.method === "POST" && url.pathname.startsWith("/render/")) {
      const key = url.pathname.split("/")[2];
      if (!REGISTRY[key]) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end(`Unknown template: ${key}`);
      }
      const data = JSON.parse(await readBody(req));
      const format = url.searchParams.get("format") || "pdf";
      if (format === "html") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        return res.end(renderToHtml(key, data));
      }
      const pdf = await renderToPdf(key, data);
      res.writeHead(200, { "Content-Type": "application/pdf" });
      return res.end(pdf);
    }

    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  } catch (e) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`Error: ${e.message}`);
  }
});

server.listen(PORT, () => console.log(`문서발급 서비스 실행: http://localhost:${PORT}`));
