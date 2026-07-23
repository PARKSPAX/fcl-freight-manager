#!/usr/bin/env node
// 데이터가 서식 스키마를 준수하는지 검증. WMS 연동 전 데이터 정합성 확인용.
// 사용법: node renderer/validate.js <서식코드> <데이터.json>
import fs from "node:fs";
import path from "node:path";
import { REGISTRY } from "./registry.js";
import { ROOT } from "./engine.js";

async function main() {
  const [key, dataPath] = process.argv.slice(2);
  if (!key || !dataPath) {
    console.error("사용법: node renderer/validate.js <서식코드> <데이터.json>");
    process.exit(1);
  }
  const entry = REGISTRY[key];
  if (!entry) {
    console.error(`알 수 없는 서식코드: ${key}`);
    process.exit(1);
  }

  let Ajv;
  try {
    ({ default: Ajv } = await import("ajv"));
  } catch {
    console.error("검증에는 ajv가 필요합니다: npm i ajv");
    process.exit(1);
  }

  const schema = JSON.parse(fs.readFileSync(path.join(ROOT, entry.schema), "utf8"));
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const ajv = new Ajv({ allErrors: true, strict: false });
  const validate = ajv.compile(schema);

  if (validate(data)) {
    console.log(`✓ 유효: ${key} (${dataPath})`);
  } else {
    console.error(`✗ 검증 실패: ${key} (${dataPath})`);
    for (const err of validate.errors) {
      console.error(`  - ${err.instancePath || "/"} ${err.message}`);
    }
    process.exit(1);
  }
}

main();
