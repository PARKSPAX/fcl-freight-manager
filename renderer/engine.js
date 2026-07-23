// 팍스솔루션 서식 렌더링 엔진 (언어 중립 HTML 산출 + 선택적 PDF).
// WMS 연동 시 이 모듈의 renderToHtml() 만 호출하면 됩니다.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Handlebars from "handlebars";
import { REGISTRY } from "./registry.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, "..");

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".gif": "image/gif" };

function fileToDataUri(relOrAbs) {
  if (!relOrAbs) return "";
  const abs = path.isAbsolute(relOrAbs) ? relOrAbs : path.join(ROOT, relOrAbs);
  if (!fs.existsSync(abs)) return "";
  const ext = path.extname(abs).toLowerCase();
  const mime = MIME[ext] || "application/octet-stream";
  return `data:${mime};base64,${fs.readFileSync(abs).toString("base64")}`;
}

// assets/ 에서 basename(logo/seal 등)에 맞는 이미지를 확장자 무관하게 자동 탐색.
// 지정 경로가 있으면 그것을 우선 사용하고, 없으면 assets/<base>.{png,jpg,jpeg,svg,gif} 순으로 탐색.
function resolveAsset(preferredPath, base) {
  if (preferredPath) {
    const uri = fileToDataUri(preferredPath);
    if (uri) return uri;
  }
  for (const ext of [".png", ".jpg", ".jpeg", ".svg", ".gif"]) {
    const uri = fileToDataUri(path.join("assets", base + ext));
    if (uri) return uri;
  }
  return "";
}

function loadCompany() {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config/company.json"), "utf8"));
  cfg.logoDataUri = resolveAsset(cfg.logoPath, "logo");
  cfg.sealDataUri = resolveAsset(cfg.sealPath, "seal");
  return cfg;
}

let partialsRegistered = false;
function registerPartials() {
  if (partialsRegistered) return;
  const partialDir = path.join(ROOT, "templates/_partials");
  for (const [name, file] of [
    ["letterhead", "letterhead.hbs"],
    ["footer", "footer.hbs"],
    ["loiInfo", "loi-info.hbs"],
    ["loiSign", "loi-sign.hbs"],
  ]) {
    Handlebars.registerPartial(name, fs.readFileSync(path.join(partialDir, file), "utf8"));
  }
  partialsRegistered = true;
}

function todayISO() {
  // 로케일 비의존 YYYY-MM-DD
  return new Date().toISOString().slice(0, 10);
}

/**
 * 데이터 → 완성된 단일 HTML 문서 문자열.
 * @param {string} templateKey  REGISTRY 키 (예: "isf-worksheet")
 * @param {object} data         서식 데이터 (스키마 준수). meta.documentNo / meta.issueDate 선택.
 * @returns {string} self-contained HTML
 */
export function renderToHtml(templateKey, data) {
  const entry = REGISTRY[templateKey];
  if (!entry) throw new Error(`Unknown template: ${templateKey}. Valid: ${Object.keys(REGISTRY).join(", ")}`);
  registerPartials();

  const company = loadCompany();
  const css = fs.readFileSync(path.join(ROOT, "templates/styles/document.css"), "utf8");
  const src = fs.readFileSync(path.join(ROOT, entry.template), "utf8");
  const tpl = Handlebars.compile(src, { noEscape: false });

  const meta = { documentNo: "", issueDate: todayISO(), ...(data.meta || {}) };
  const body = tpl({ ...data, company, meta });

  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>${entry.labelKr} - ${company.nameKr}</title>
<style>${css}</style>
</head>
<body>
${body}
</body>
</html>`;
}

/**
 * HTML → PDF (Playwright/Chromium). Playwright 미설치 시 명확한 에러.
 * @returns {Promise<Buffer>}
 */
export async function renderToPdf(templateKey, data) {
  const html = renderToHtml(templateKey, data);
  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    throw new Error("PDF 생성에는 playwright가 필요합니다: npm i playwright (Chromium은 이 환경에 사전 설치됨)");
  }
  const launchOpts = {};
  if (process.env.PLAYWRIGHT_CHROMIUM_PATH) launchOpts.executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH;
  const browser = await chromium.launch(launchOpts);
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle" });
    return await page.pdf({ format: "A4", printBackground: true });
  } finally {
    await browser.close();
  }
}

export { loadCompany, REGISTRY };
