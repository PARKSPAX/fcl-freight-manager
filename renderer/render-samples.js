#!/usr/bin/env node
// 모든 서식의 샘플 데이터를 dist/ 로 일괄 렌더링(HTML). 미리보기/검수용.
// PDF까지 원하면: node renderer/render-samples.js --pdf
import fs from "node:fs";
import path from "node:path";
import { renderToHtml, renderToPdf, ROOT } from "./engine.js";
import { REGISTRY, TEMPLATE_KEYS } from "./registry.js";

const wantPdf = process.argv.includes("--pdf");
const distDir = path.join(ROOT, "dist");
fs.mkdirSync(distDir, { recursive: true });

for (const key of TEMPLATE_KEYS) {
  const entry = REGISTRY[key];
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, entry.sample), "utf8"));
  const html = renderToHtml(key, data);
  fs.writeFileSync(path.join(distDir, `${key}.html`), html, "utf8");
  console.log(`✓ HTML  dist/${key}.html`);
  if (wantPdf) {
    const buf = await renderToPdf(key, data);
    fs.writeFileSync(path.join(distDir, `${key}.pdf`), buf);
    console.log(`✓ PDF   dist/${key}.pdf`);
  }
}
console.log(`\n완료: ${TEMPLATE_KEYS.length}종 서식 렌더링.`);
