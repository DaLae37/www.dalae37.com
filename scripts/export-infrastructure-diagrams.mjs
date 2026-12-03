// Manual export from the public PDF. Requires Poppler (pdftocairo and pdftotext).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const pdf = fileURLToPath(new URL("../public/resource/infrastructure/infrastructure.pdf", import.meta.url));
const drawings = [
  { name: "www-page", y: 124, labels: "브라우저 HTTPS Cloudflare 프록시 DNS 웹 Nginx www 진입점 Next.js 페이지 HTML" },
  { name: "www-team-card", y: 294, labels: "Next.js 서버 팀별 서명 GET 팀 카드 Lambda JSON을 카드 HTML로 변환 Sport API 팀별 경기·순위 JSON" },
];
const exports = drawings.map(({ name, y, labels }) => {
  const crop = ["-f", "9", "-l", "9", "-r", "72", "-x", "46", "-y", String(y), "-W", "870", "-H", "82"];
  const text = execFileSync("pdftotext", [...crop, "-raw", pdf, "-"], { encoding: "utf8" });
  assert.equal(text.trim().replace(/\s+/g, " "), labels, `${name}: PDF의 도면 위치와 문구를 확인하세요.`);
  // Poppler rotates the specified paper size for this landscape page.
  const svg = execFileSync("pdftocairo", [
    "-svg", ...crop, "-paperw", "82", "-paperh", "870", "-noshrink", "-nocenter", pdf, "-",
  ], { encoding: "utf8" });
  assert(svg.includes('viewBox="0 0 870 82"'));
  return { name, svg };
});

for (const { name, svg } of exports) {
  writeFileSync(new URL(`../public/architecture/${name}.svg`, import.meta.url), svg);
}
