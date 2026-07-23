#!/usr/bin/env node
// CLI: 데이터 JSON → HTML/PDF 문서 발급.
// 사용법:
//   node renderer/render.js <templateKey> <data.json> [--pdf] [-o out파일]
//   node renderer/render.js --list
import fs from "node:fs";
import path from "node:path";
import { renderToHtml, renderToPdf } from "./engine.js";
import { REGISTRY, TEMPLATE_KEYS } from "./registry.js";

function usage() {
  console.log(`팍스솔루션 서식 발급기

사용법:
  node renderer/render.js <서식코드> <데이터.json> [옵션]
  node renderer/render.js --list

옵션:
  --pdf            PDF로 출력 (기본: HTML)
  -o, --out <경로>  출력 파일 경로 (기본: dist/<서식코드>.<확장자>)

서식코드:
${TEMPLATE_KEYS.map((k) => `  - ${k.padEnd(20)} ${REGISTRY[k].labelKr}`).join("\n")}`);
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.length === 0 || argv.includes("-h") || argv.includes("--help")) return usage();
  if (argv.includes("--list")) {
    console.log(JSON.stringify(TEMPLATE_KEYS.map((k) => ({ code: k, ...REGISTRY[k] })), null, 2));
    return;
  }

  const key = argv[0];
  const dataPath = argv[1];
  const wantPdf = argv.includes("--pdf");
  const outIdx = Math.max(argv.indexOf("-o"), argv.indexOf("--out"));
  const outArg = outIdx >= 0 ? argv[outIdx + 1] : null;

  if (!REGISTRY[key]) {
    console.error(`알 수 없는 서식코드: ${key}\n`);
    return usage();
  }
  if (!dataPath || !fs.existsSync(dataPath)) {
    console.error(`데이터 파일을 찾을 수 없습니다: ${dataPath}`);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const ext = wantPdf ? "pdf" : "html";
  const out = outArg || path.join("dist", `${key}.${ext}`);
  fs.mkdirSync(path.dirname(out), { recursive: true });

  if (wantPdf) {
    const buf = await renderToPdf(key, data);
    fs.writeFileSync(out, buf);
  } else {
    fs.writeFileSync(out, renderToHtml(key, data), "utf8");
  }
  console.log(`✓ 발급 완료: ${out}`);
}

main().catch((e) => {
  console.error("발급 실패:", e.message);
  process.exit(1);
});
