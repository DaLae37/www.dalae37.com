// Manual import: node scripts/import-infrastructure.mjs ../Infrastructure [reviewed-revision]
// Use --worktree in place of a revision to preview unpublished public data without a commit link.
// Without a revision, reproduce the commit recorded in the website snapshot.
// Render the companion SVG again if diagrams/www-infrastructure.mmd changes.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const snapshotPath = new URL("../src/data/infrastructure.json", import.meta.url);
const [repository, revision] = process.argv.slice(2);
assert(repository, "Infrastructure 저장소 경로가 필요합니다.");
const source = revision ?? JSON.parse(readFileSync(snapshotPath, "utf8")).commit;
assert(source, "공개 커밋 또는 로컬 미리보기용 --worktree를 지정하세요.");
const commit = source === "--worktree" ? null : execFileSync("git", [
  "-C", repository, "rev-parse", "--verify", "--end-of-options", `${source}^{commit}`,
], { encoding: "utf8" }).trim();

function readSource(path) {
  if (!commit) return readFileSync(join(repository, path), "utf8");
  return execFileSync("git", ["-C", repository, "show", `${commit}:${path}`], { encoding: "utf8" });
}

function readModel(path) {
  return JSON.parse(readSource(`docs/architecture/${path}.json`));
}

// Ruby's standard YAML parser is also used by the upstream architecture tools.
// Only explicitly selected names, placements and labels go into the snapshot.
function readInventory(path) {
  return JSON.parse(execFileSync("ruby", ["-ryaml", "-rjson", "-e",
    'puts JSON.generate(YAML.safe_load(STDIN.read).fetch("infrastructure"))',
  ], { input: readSource(path), encoding: "utf8" }));
}

const inventory = {
  ...readInventory("infrastructure.yaml"),
  home: readInventory("infrastructure.home.yaml").home,
};

function resource(ref) {
  let item = inventory;
  for (const part of ref.split(".")) {
    item = item[part];
    assert(item && item.public !== false && (item.state ?? "as_is") === "as_is", `현재 공개 인벤토리 참조: ${ref}`);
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

function deployment(key, role, system) {
  const id = `component.${key}.${role}`;
  const item = models[key].deployments.find((item) => item.component === id && current(item));
  assert(item, `현재 공개 배포: ${id}`);
  if (system) assert.equal(item.system, system);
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

const webHost = deployment("www", "next", "system.www-cluster");
const webConnector = deployment("www", "connector", "system.www-cluster");
const apiHost = deployment("api", "sport");
const apiProxy = deployment("api", "nginx");
const dashboardHost = deployment("tqqq", "dashboard", "system.tqqq-cluster");
const connector = deployment("tqqq", "connector", "system.tqqq-cluster");
const worker = deployment("tqqq", "engine", "system.tqqq-cluster");
const database = deployment("tqqq", "postgres");
assert.equal(apiHost.system, apiProxy.system);
assert.equal(resource("aws.compute.ecc01").service, "ec2");
for (const id of ["lambda01", "lambda02"]) assert.equal(resource(`aws.compute.${id}`).service, "lambda");

for (const [key, system] of [["api", "system.api-host"], ["resource", "system.resource-cdn"]]) {
  const record = resource(`cloudflare.dns.records.${key}`);
  assert.equal(record.proxied, true);
  assert.equal(record.fqdn, models[key].service.domain);
  assert.equal(record.target, node(system).inventory_ref);
}
for (const key of ["www", "tqqq"]) {
  const ref = node(`system.${key}-cluster`).inventory_ref;
  const cluster = resource(ref);
  const route = resource(`cloudflare.tunnel.routes.${key}`);
  assert.notEqual(resource("cloudflare.dns.records")[key]?.proxied, true);
  assert.equal(route.fqdn, models[key].service.domain);
  assert.equal(route.target, ref);
  assert.equal(cluster.service, "ecs");
  assert.equal(cluster.launch_type, "fargate");
  assert.equal(cluster.location, "seoul");
}
const webCluster = node("system.www-cluster").inventory_ref;
assert.notEqual(webCluster, node("system.tqqq-cluster").inventory_ref);
assert.equal(resource(`${webCluster}.services.www`).domain, models.www.service.domain);
const tunnel = node("system.cloudflare-tunnel").name;
for (const steps of [www.steps, local]) {
  assert.deepEqual(steps.map(({ from, to }) => [from, to]), [
    [node("actor.browser").name, tunnel], [tunnel, webConnector.component], [webConnector.component, webHost.component],
  ]);
}
assert.equal(rewrite.at(-1).from, webHost.component);
assert.equal(rewrite.at(-1).to, direct.to);

const { api: apiModel, resource: assetModel } = models;
const cloud = [
  { provider: "Cloudflare", rows: [
    ["DNS · 프록시", `공개 도메인 연결. ${apiModel.service.domain}과 ${assetModel.service.domain}에만 공통 프록시 적용`],
    [tunnel, "웹사이트와 TQQQ 대시보드에 각각 독립된 터널 커넥터 배치"],
  ] },
  { provider: "AWS", rows: [
    ["EC2", "서울 리전에 기존 웹 서버 인스턴스 보유"],
    [team.to, "서울 리전에서 팀별 경기 정보를 HTML 카드로 변환"],
    [worker.system, "서울 리전에서 웹사이트와 TQQQ 대시보드·엔진을 서로 다른 클러스터에 배포"],
    [database.system, "서울 리전에 TQQQ 주문 이벤트와 체결 상태 저장 설계"],
    [origin.from, `${assetModel.service.domain}의 이미지와 PDF를 캐시해 전 세계에 배포`],
    [origin.to, "서울 리전에 이미지와 PDF 원본 저장"],
    ["Amazon VPC", "서울 리전의 AWS 서비스용 가상 네트워크"],
  ] },
  { provider: "Google Cloud", rows: [
    [apiHost.system, `오리건 리전에서 Docker Compose로 ${apiProxy.component}와 ${apiHost.component} 배치`],
    ["Google Cloud VPC", "오리건 리전의 Sport API 서버를 연결하는 글로벌 가상 네트워크"],
  ] },
  { provider: "Azure", rows: [
    [node("system.azure-sql").name, "서울 리전의 데이터베이스와 웹사이트 연동 예정"],
    ["네트워크 주소 공간", "서울 리전 네트워크 설계"],
  ] },
];

function service(key, description, overview, diagrams, rows) {
  const { domain } = models[key].service;
  return { key, domain, description, overview, diagrams, rows };
}

const services = [
  service("www", "프로필·프로젝트·인프라·웹 게임 제공", `${tunnel} → ${webConnector.component} → ${webHost.component}`, [
    { title: `일반 페이지 · ${www.name}`, steps: [
      [www.steps[0].from, www.steps[0].request], [www.steps[0].to, www.steps[1].request],
      [webConnector.component, www.steps[2].request], [webHost.component, "페이지 HTML 생성 후 역순으로 반환"],
    ], image: "/architecture/www-page.svg" },
    { title: "홈 팀 카드", steps: [
      [`${team.from} 서버`, "팀별 서명 요청"], [team.to, "JSON을 카드 HTML로 변환"], [apiHost.component, "팀별 순위·경기 JSON 반환"],
    ], image: "/architecture/www-team-card.svg" },
    { title: "내장 PDF 뷰어·다운로드", steps: [
      [local[0].from, local[0].request], [local[0].to, `${local[1].to}를 통해 경로 전달`],
      [local[2].to, "빌드 시 RESOURCE_URL이 있으면 /resource 접두사 제거"], ["PDF 원본", "RESOURCE_URL 설정 시에만 요청 전달"],
    ], image: "/architecture/www-pdf.svg" },
  ], [
    ["일반 페이지", `${tunnel}에서 ${webConnector.component}를 거쳐 ${webHost.component}로 요청 전달. ${webHost.component}가 생성한 HTML은 역순으로 브라우저에 반환`],
    ["ECS Fargate", `AWS 서울 리전의 두 가용 영역에 걸쳐 퍼블릭 서브넷 지정. 같은 태스크에 ${webConnector.component}와 ${webHost.component} 컨테이너 배치`],
    ["컨테이너 시작 순서", `${webHost.component}의 /healthz 응답으로 website 컨테이너가 HEALTHY 상태가 되면 ${webConnector.component} 시작`],
    ["홈 팀 카드", `${team.from}에서 팀별 Lambda에 서명된 GET 요청. Lambda가 ${apiHost.component}에서 조회한 경기 정보를 ${team.response}로 변환. 요청 실패 시 해당 팀의 대체 화면 표시`],
    ["홈 로고·새 창 PDF", `RESOURCE_URL 설정 시 브라우저에서 ${direct.to}에 직접 요청, 미설정 시 같은 도메인의 /resource/... 요청`],
    ["내장 PDF 뷰어·다운로드", `항상 ${local[0].request}`],
    ["Next.js rewrite", "빌드 시 RESOURCE_URL이 있으면 /resource 접두사를 제거하고 원본으로 요청 전달. 미설정 시 외부 전달 규칙 없음"],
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
    ["ECS Fargate", `웹사이트와 별도의 클러스터 사용. 대시보드와 ${connector.component}는 같은 태스크에 배치하고 엔진은 별도 태스크에 배치`],
    ["자동매매 워커", `주기적으로 전략을 평가하고 주문 조건 충족 시 ${order.to} 호출`],
    ["거래 기록", `${database.system}에 ${record.request}`],
    ["이전 계획", "데이터베이스는 RDS에서 홈 서버 PostgreSQL로, 엔진은 ECS에서 EC2의 Docker로 이전 예정"],
  ]),
];

const snapshot = { commit, home, cloud, services, flow: www };
writeFileSync(snapshotPath, JSON.stringify(snapshot, null, 2) + "\n");
