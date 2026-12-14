// Manual import: node scripts/import-infrastructure.mjs ../Infrastructure [reviewed-revision]
// Without a revision, reproduce the commit recorded in the website snapshot.
// Render the companion SVG again if diagrams/www-infrastructure.mmd changes.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";

const snapshotPath = new URL("../src/data/infrastructure.json", import.meta.url);
const [repository, revision] = process.argv.slice(2);
assert(repository, "Infrastructure 저장소 경로가 필요합니다.");
const source = revision ?? JSON.parse(readFileSync(snapshotPath, "utf8")).commit;
const commit = execFileSync("git", ["-C", repository, "rev-parse", "--verify", "--end-of-options", `${source}^{commit}`], { encoding: "utf8" }).trim();

function readSource(path) {
  return execFileSync("git", ["-C", repository, "show", `${commit}:${path}`], { encoding: "utf8" });
}

function readModel(path) {
  return JSON.parse(readSource(`docs/architecture/${path}.json`));
}

// Ruby's standard YAML parser is also used by the upstream architecture tools.
// Only explicitly selected names, placements and labels go into the snapshot.
const inventory = JSON.parse(execFileSync("ruby", ["-ryaml", "-rjson", "-e",
  'puts JSON.generate(YAML.safe_load(STDIN.read).fetch("infrastructure"))',
], { input: readSource("infrastructure.yaml"), encoding: "utf8" }));

function resource(ref) {
  let item = inventory;
  for (const part of ref.split(".")) {
    item = item[part];
    assert(item && item.public !== false, `공개 인벤토리 참조: ${ref}`);
  }
  return item;
}

const models = {};
const nodes = new Map([["actor.browser", { name: "브라우저", state: "as_is" }]]);
const current = (item) => item.public === true && item.state === "as_is";
for (const system of readModel("systems").filter(current)) {
  const item = resource(system.inventory_ref);
  assert.equal(system.state, item.state ?? "as_is");
  nodes.set(system.id, system);
}

for (const key of ["www", "api", "resource", "tqqq"]) {
  const model = readModel(`services/${key}`);
  assert(model.service.public === true && model.service.state === "as_is" && model.service.id === `service.${key}`);
  models[key] = model;
  for (const component of model.components.filter(current)) {
    nodes.set(component.id, component);
  }
}

function node(id) {
  const item = nodes.get(id);
  assert(item, `현재 공개 참조: ${id}`);
  return item;
}

function relationship(key, id) {
  const edge = models[key].relationships.find((item) => item.id === id && current(item));
  assert(edge, `공개 관계: ${key}/${id}`);
  return { from: node(edge.from).name, to: node(edge.to).name, request: edge.request, response: edge.response };
}

function flow(key, id) {
  const item = models[key].flows.find((item) => item.id === id && current(item));
  assert(item?.path.length, `공개 흐름: ${key}/${id}`);
  const steps = item.path.map((id) => relationship(key, id));
  return { name: item.name, steps };
}

function deployment(key, role) {
  const id = `component.${key}.${role}`;
  const item = models[key].deployments.find((item) => item.component === id && current(item));
  assert(item, `현재 공개 배포: ${id}`);
  return { component: node(id).name, system: node(item.system).name };
}

const lan = "home.network.lan";
const server = "home.compute.server";
const hypervisor = "home.virtualization.proxmox";
const homeName = (ref, fallback) => resource(ref).name ?? fallback;
assert.equal(resource(lan).type, "network");
for (const ref of ["home.network.router", server, "home.compute.workstation"]) {
  assert.equal(resource(ref).network_ref, lan);
}
for (const [child, parent] of [
  [hypervisor, server], ["home.virtualization.ubuntu", hypervisor], ["home.virtualization.truenas", hypervisor],
  ["home.containers.docker", "home.virtualization.ubuntu"], ["home.containers.immich", "home.containers.docker"],
]) {
  assert.equal(resource(child).hosted_on, parent);
}
assert.equal(resource("home").basis, "design");
assert.equal(resource("home.compute.workstation").role, "development");
assert.equal(resource("home.containers.immich").role, "photos");
assert.equal(resource("home.virtualization.truenas").role, "nas");
const home = {
  network: [homeName("home.network.router", "라우터"), resource(server).name, `개발용 ${resource("home.compute.workstation").name}`],
  host: [resource(server).name, homeName(hypervisor, "Proxmox")],
  workloads: [homeName("home.containers.docker", "Docker"), homeName("home.containers.immich", "Immich")],
  rows: [
    ["라우터", "인터넷과 홈 LAN 연결"],
    [resource(server).name, "Proxmox 가상화 호스트"],
    [resource("home.compute.workstation").name, "개발용 워크스테이션"],
    [homeName(hypervisor, "Proxmox"), "Ubuntu VM과 TrueNAS VM 호스팅"],
    [homeName("home.virtualization.ubuntu", "Ubuntu VM"), `${homeName("home.containers.docker", "Docker")}에서 사진 서비스 ${homeName("home.containers.immich", "Immich")} 실행`],
    [homeName("home.virtualization.truenas", "TrueNAS VM"), "NAS 스토리지 제공"],
    [homeName("home.containers.docker", "Docker"), "Ubuntu VM에서 Immich 컨테이너 실행"],
    [homeName("home.containers.immich", "Immich"), "사진 서비스"],
  ],
};

const www = flow("www", "infrastructure");
const api = flow("api", "team");
const cache = flow("resource", "cache-hit");
const dashboard = flow("tqqq", "dashboard");
const team = relationship("www", "get-team-card");
const cardApi = flow("api", "card").steps[0];
assert.equal(team.to, cardApi.from);
const direct = flow("www", "pdf-direct").steps.at(-1);
const local = flow("www", "pdf-local").steps;
const rewrite = flow("www", "pdf-viewer").steps;
assert.deepEqual(rewrite.slice(0, -1), local);
const kbo = flow("api", "kbo").steps.at(-1);
const kleague = flow("api", "kleague").steps.at(-1);
const origin = flow("resource", "cache-miss").steps.at(-1);
const order = flow("tqqq", "order").steps[0];
const record = flow("tqqq", "record").steps[0];

const webHost = deployment("www", "next");
const webProxy = deployment("www", "nginx");
const apiHost = deployment("api", "sport");
const apiProxy = deployment("api", "nginx");
const dashboardHost = deployment("tqqq", "dashboard");
const connector = deployment("tqqq", "connector");
const worker = deployment("tqqq", "engine");
const database = deployment("tqqq", "postgres");
assert.equal(webHost.system, webProxy.system);
assert.equal(apiHost.system, apiProxy.system);
assert.equal(dashboardHost.system, connector.system);
assert.equal(dashboardHost.system, worker.system);
for (const id of ["was01", "was02"]) assert.equal(resource(`aws.compute.${id}`).service, "lambda");

const { api: apiModel, resource: assetModel, tqqq: tradingModel } = models;
const cloud = [
  { provider: "Cloudflare", rows: [
    [www.steps[0].to, "웹사이트·Sport API·정적 리소스 도메인의 요청 전달"],
    [dashboard.steps[0].to, `${tradingModel.service.domain} 대시보드 연결`],
  ] },
  { provider: "AWS", rows: [
    ["Amazon VPC", "AWS 서비스의 가상 네트워크"],
    [webHost.system, `${webProxy.component}와 ${webHost.component}를 같은 EC2에 배치`],
    [team.to, "웹사이트 홈에 표시할 팀 카드 HTML 생성"],
    [origin.from, `${assetModel.service.domain}의 이미지·PDF 캐시`],
    [origin.to, "CloudFront 캐시에 없는 파일의 원본 저장소"],
    [worker.system, "TQQQ 대시보드와 엔진을 별도 태스크에 배치하는 설계"],
    [database.system, "TQQQ 주문 이벤트와 체결 상태 저장 설계"],
  ] },
  { provider: "Google Cloud", rows: [
    ["Google Cloud VPC", "Sport API 서버의 가상 네트워크"],
    [apiHost.system, `${apiModel.service.domain}의 ${apiProxy.component}와 ${apiHost.component} 배치`],
  ] },
  { provider: "Azure", rows: [
    [node("system.azure-sql").name, "웹사이트 연동 예정"],
    ["네트워크 주소 공간", "서울 리전 네트워크 설계"],
  ] },
];

function service(key, description, overview, diagrams, rows) {
  const { domain } = models[key].service;
  return { key, domain, description, overview, diagrams, rows };
}

const services = [
  service("www", "프로필·프로젝트·인프라·웹 게임 제공", `웹 페이지 · ${webProxy.component} → ${webHost.component}`, [
    { title: `일반 페이지 · ${www.name}`, steps: [
      [www.steps[0].from, "페이지 요청"], [www.steps[0].to, "엣지 프록시"],
      [webProxy.component, "웹사이트 진입점"], [webHost.component, "페이지 HTML 생성"],
    ], image: "/architecture/www-page.svg" },
    { title: "홈 팀 카드", steps: [
      [`${team.from} 서버`, "팀별 서명 요청"], [team.to, "JSON을 카드 HTML로 변환"], [apiHost.component, "팀별 순위·경기 JSON 반환"],
    ], image: "/architecture/www-team-card.svg" },
    { title: "내장 PDF 뷰어·다운로드", steps: [
      [local[0].from, "내장 뷰어·다운로드"], ["Cloudflare · Nginx", "웹사이트 진입점"],
      [webHost.component, "원본 경로로 변환"], ["PDF 원본", "RESOURCE_URL 설정 시"],
    ], image: "/architecture/www-pdf.svg" },
  ], [
    ["일반 페이지", `${webProxy.component}가 ${webHost.component}에 경로 전달, 페이지 HTML 반환`],
    ["홈 팀 카드", `${team.from}에서 팀별 Lambda 호출, ${apiHost.component}의 경기 정보로 만든 ${team.response} 표시. 요청 실패 시 해당 팀의 대체 화면 표시`],
    ["홈 로고·새 창 PDF", `RESOURCE_URL 설정 시 브라우저에서 ${direct.to}에 직접 요청, 미설정 시 같은 도메인의 /resource/... 요청`],
    ["내장 PDF 뷰어·다운로드", `항상 ${local[0].request}`],
    ["Next.js rewrite", "빌드 시 RESOURCE_URL이 있으면 /resource 접두사를 제거한 경로로 원본에 요청. 값이 없으면 같은 도메인에서 처리"],
  ]),
  service("api", "팀별 순위와 다음 경기를 JSON으로 반환", `경기 정보 · ${apiProxy.component} → ${apiHost.component}`, [
    { title: "팀별 조회 · /sport 요청", steps: [
      ["API 호출자", "브라우저 또는 팀 카드 함수"], [api.steps[0].to, "엣지 프록시"],
      [apiProxy.component, "API 진입점"], [apiHost.component, "팀별 경기 정보 반환"],
    ], image: "/architecture/api.svg" },
  ], [
    ["/sport", `${apiProxy.component}에서 ${apiHost.component}로 전달, 팀 정보, 순위, 다음 경기, 갱신 시각을 JSON으로 반환`],
    ["팀별 캐시", "팀별 결과를 메모리에 기본 10분간 보관, 캐시 적중 시 저장된 JSON 반환"],
    ["캐시에 없는 팀", `삼성 라이온즈는 ${kbo.to}, FC서울은 ${kleague.to}에서 순위와 일정 조회`],
  ]),
  service("resource", "이미지와 PDF 배포", `정적 파일 · ${origin.from} → 캐시 미스 시 S3`, [
    { title: "정적 파일 요청", steps: [
      ["파일 요청자", "브라우저 또는 Next.js"], [cache.steps[0].to, "리소스 도메인"],
      [origin.from, "캐시 응답"], [origin.to, "이미지·PDF 원본 저장"],
    ], image: "/architecture/resource.svg" },
  ], [
    ["캐시 적중", `${origin.from}에서 캐시된 이미지·PDF 반환`],
    ["캐시 미스", `캐시에 없는 파일만 ${origin.to} 원본에서 조회`],
  ]),
  service("tqqq", "거래 현황과 차트 조회, 자동매매와 주문 처리", "거래 조회 · 대시보드 → 엔진 읽기 API", [
    { title: "대시보드 조회", steps: [
      [dashboard.steps[0].from, "대시보드 요청"], [dashboard.steps[0].to, connector.component],
      [dashboardHost.component, "서버 측 GET 요청"], ["엔진 읽기 API", "보유 현황·거래 이력 반환"],
    ], image: "/architecture/tqqq-dashboard.svg" },
    { title: "자동매매 워커", fork: true, steps: [
      ["Python 워커", "시세·거래일을 기준으로 전략 평가"], ["PostgreSQL", "주문 의도와 체결 상태 기록"],
      [order.to, "조건 충족 시 주문 전송 및 체결 대사"],
    ], image: "/architecture/tqqq-engine.svg" },
  ], [
    ["대시보드 조회", `엔진 ${dashboard.steps.at(-1).request}. 브라우저에서 TradingView 차트를 별도로 로드`],
    ["배포 설계", `${dashboardHost.system}에서 ${connector.component}와 대시보드를 같은 태스크에 배치하고 엔진은 별도 태스크로 분리`],
    ["자동매매 워커", `주기적으로 전략을 평가하고 주문 조건 충족 시 ${order.to} 호출`],
    ["거래 기록", `${database.system}에 ${record.request}`],
    ["이전 계획", "데이터베이스는 RDS에서 홈 서버 PostgreSQL로, 엔진은 ECS에서 EC2의 Docker로 이전 예정"],
  ]),
];

const snapshot = { commit, home, cloud, services, flow: www };
writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2) + "\n");
