// Manual export from the public PDF. Requires Poppler (pdftocairo and pdftotext).
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const pdf = fileURLToPath(new URL("../public/resource/infrastructure/infrastructure.pdf", import.meta.url));
const pages = execFileSync("pdftotext", ["-raw", pdf, "-"], { encoding: "utf8" }).split("\f");
const drawings = [
  { name: "home", title: "홈 서버 구성도", area: [52, 82, 520, 398], labels: ["홈 LAN", "Immich", "TrueNAS VM", "Mac mini"] },
  { name: "home-network", title: "홈 서버 네트워크 구성도", labels: ["Remote Client", "Router", "통합 서버", "Mac mini"] },
  { name: "home-deployment", title: "홈 서버 배포 구성", labels: ["통합 서버", "Proxmox", "Immich", "NAS 스토리지"] },
  { name: "cloud-aws", title: "클라우드 구성도", area: [40, 76, 526, 418], labels: ["ECS Fargate", "웹사이트", "Lambda", "TQQQ 대시보드·엔진 배포", "RDS PostgreSQL", "Amazon S3"] },
  { name: "cloud-providers", title: "클라우드 구성도", area: [570, 76, 350, 418], labels: ["Google Cloud", "Cloudflare", "Tunnel", "웹사이트·TQQQ 연결", "Azure SQL Database"] },
  { name: "cloud-network", title: "클라우드 네트워크 구성도", labels: ["도메인", "공통 프록시", "Tunnel", "웹사이트 연결", "cloudflared", "Next.js", "TQQQ 연결", "Dashboard / BFF"] },
  { name: "cloud-deployment", title: "클라우드 배포 구성", labels: ["웹사이트 · ECS Fargate", "cloudflared", "Next.js", "Docker Compose", "API Nginx", "Sport API", "AWS Lambda", "TQQQ · ECS Fargate", "RDS PostgreSQL", "CloudFront"] },
  { name: "www-page", title: "www.dalae37.com", y: 115, labels: ["브라우저", "Cloudflare Tunnel", "cloudflared", "Next.js", "페이지 HTML 생성"] },
  { name: "www-team-card", title: "www.dalae37.com", y: 290, labels: ["Next.js 서버", "팀 카드 Lambda", "Sport API"] },
  { name: "www-pdf", title: "www.dalae37.com · PDF Delivery", y: 121, labels: ["내장 뷰어", "Cloudflare Tunnel", "cloudflared", "Next.js", "PDF 원본"] },
  { name: "api", title: "api.dalae37.com", y: 121, labels: ["API 호출자", "Cloudflare", "API Nginx", "Sport API"] },
  { name: "resource", title: "resource.dalae37.com", y: 121, labels: ["파일 요청자", "Cloudflare", "CloudFront", "Amazon S3"] },
  { name: "tqqq-dashboard", title: "tqqq.dalae37.com · Dashboard", y: 121, labels: ["브라우저", "Cloudflare Tunnel", "Dashboard / BFF", "엔진 읽기 API"] },
  { name: "tqqq-engine", title: "tqqq.dalae37.com · Trading Engine", y: 115, labels: ["PostgreSQL", "Python 워커", "메리츠증권 API"] },
];
const exports = drawings.map(({ name, title, area, y, labels }) => {
  const page = pages.findIndex((text) => text.trim().split("\n")[0].trim() === title) + 1;
  assert(page, `${name}: PDF에서 ${title} 페이지를 확인하세요.`);
  const [x, top, width, height] = area ?? (y ? [40, y, 880, 100] : [40, 76, 880, 418]);
  const crop = ["-f", page, "-l", page, "-r", 72, "-x", x, "-y", top, "-W", width, "-H", height].map(String);
  const text = execFileSync("pdftotext", [...crop, "-raw", pdf, "-"], { encoding: "utf8" });
  for (const label of labels) {
    assert(text.includes(label), `${name}: PDF의 도면 위치와 문구를 확인하세요. (${label})`);
  }
  // Poppler rotates the specified paper size for these landscape pages.
  const svg = execFileSync("pdftocairo", [
    "-svg", ...crop, "-paperw", String(height), "-paperh", String(width), "-noshrink", "-nocenter", pdf, "-",
  ], { encoding: "utf8" });
  assert(svg.includes(`viewBox="0 0 ${width} ${height}"`));
  return { name, svg };
});

for (const { name, svg } of exports) {
  writeFileSync(new URL(`../public/architecture/${name}.svg`, import.meta.url), svg);
}
