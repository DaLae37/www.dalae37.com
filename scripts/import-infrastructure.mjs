// Run manually with a local Infrastructure checkout. Normal builds use the reviewed snapshot.
// Render the companion SVG from the same commit when updating the snapshot:
// git -C <Infrastructure> show <commit>:docs/architecture/diagrams/www-infrastructure.mmd | mmdc -i - -t neutral -o public/architecture/www-infrastructure.svg
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const commit = "7e7a6c39e8467d29bdf46fcc768c6cac4daade8e";
const repository = process.argv[2];
assert(repository, "Infrastructure 저장소 경로가 필요합니다.");

function readSource(path) {
  return execFileSync("git", ["-C", repository, "show", `${commit}:docs/architecture/${path}`], { encoding: "utf8" });
}

const model = JSON.parse(readSource("services/www.json"));
const systems = JSON.parse(readSource("systems.json"));
const current = (item) => item.public === true && item.state === "as_is";
assert(current(model.service) && model.service.id === "service.www");

const nodes = new Map([
  ["actor.browser", "브라우저"],
  ...[...model.components, ...systems].filter(current).map(({ id, name }) => [id, name]),
]);

function nameOf(id) {
  assert(nodes.has(id), `공개된 현재 구성요소 또는 시스템을 확인하세요: ${id}`);
  return nodes.get(id);
}

function relationship(id) {
  const edge = model.relationships.find((item) => item.id === id && current(item));
  assert(edge, `공개된 현재 관계를 확인하세요: ${id}`);
  return { from: nameOf(edge.from), to: nameOf(edge.to), request: edge.request, response: edge.response };
}

const flow = model.flows.find((item) => item.id === "infrastructure" && current(item));
assert(flow);
const observation = model.evidence["public-page"];
assert(model.service.evidence.includes("public-page") && observation.basis === "public_response");
assert.equal(observation.ref, `https://${model.service.domain}/infrastructure`);

const home = relationship("get-team-card");
const assets = relationship("get-asset");
const snapshot = {
  commit,
  checked_at: observation.checked_at,
  http_status: observation.http_status,
  flow: { name: flow.name, steps: flow.path.map(relationship) },
  deployments: model.deployments.filter(current).map(({ component, system }) => ({
    component: nameOf(component),
    system: nameOf(system),
  })),
  home: { from: home.from, to: home.to, response: home.response },
  assets: { to: assets.to, request: assets.request },
  plans: model.components.filter((item) => item.public === true && item.state === "to_be").map(({ name }) => name),
};

writeFileSync(new URL("../src/data/infrastructure.json", import.meta.url), JSON.stringify(snapshot, null, 2) + "\n");
