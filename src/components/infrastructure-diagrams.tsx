import type { ReactNode } from "react";
import infrastructure from "@/data/infrastructure.json";

type Diagram = { title: string; steps: string[][]; image: string; fork?: boolean };

export function DiagramFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="diagram-frame">
      <div className="infrastructure-diagram" role="region" aria-label={title} tabIndex={0}>
        {children}
      </div>
      <p className="diagram-hint">좌우로 스크롤해 도면 전체를 볼 수 있습니다.</p>
    </div>
  );
}

export function HomeDiagram() {
  const { network, host, workloads } = infrastructure.home;
  return (
    <div className="infra-home">
      <DiagramFrame title="홈 서버 구성도">
        <img src="/architecture/home.svg" width="520" height="398" alt="홈 LAN의 라우터에 통합 서버와 개발용 Mac mini 연결" />
      </DiagramFrame>
      <dl>
        <dt>네트워크</dt>
        <dd>{network[0]}를 통한 홈 LAN 연결</dd>
        <dt>가상화 호스트</dt>
        <dd>{host[0]}에 {host[1]} 배치<br />Ubuntu VM과 TrueNAS VM 구성</dd>
        <dt>서비스와 개발 장비</dt>
        <dd>Ubuntu VM의 {workloads[0]}에서 {workloads[1]} 실행<br />{network[2]} 사용</dd>
      </dl>
    </div>
  );
}

export function CloudDiagram() {
  return (
    <div className="infra-cloud">
      <DiagramFrame title="AWS 자원 구성도">
        <img src="/architecture/cloud-aws.svg" width="526" height="418"
          alt="ECS Fargate의 웹사이트에서 Lambda로 팀 카드 요청. 별도 클러스터에 TQQQ 대시보드와 엔진 배포, RDS PostgreSQL에 거래 기록 저장 설계. CloudFront 캐시에 없는 파일만 S3에서 조회" />
      </DiagramFrame>
      <DiagramFrame title="Google Cloud, Cloudflare, Azure 자원 구성도">
        <img src="/architecture/cloud-providers.svg" width="350" height="418"
          alt="Google Cloud의 Compute Engine에 Sport API 배치. Cloudflare 프록시로 API와 정적 리소스 연결, Tunnel로 웹사이트와 TQQQ 연결. Azure SQL Database와 웹사이트 연동 예정" />
      </DiagramFrame>
    </div>
  );
}

export function DetailDiagram({ name, title, alt }: { name: string; title: string; alt: string }) {
  return (
    <details>
      <summary>{title}</summary>
      <DiagramFrame title={title}>
        <img src={`/architecture/${name}.svg`} width="880" height="418" loading="lazy" alt={alt} />
      </DiagramFrame>
    </details>
  );
}

export function ServiceDiagram({ diagram }: { diagram: Diagram }) {
  const { steps, fork, image } = diagram;
  const labels = steps.map((step) => step.join(", "));
  const alt = fork ? `${labels[0]}. ${labels.slice(1).join(". ")}` : labels.join(" → ");
  // Reuse the icons in the 880 × 100 drawing. The worker sits between its two destinations.
  const centers = fork ? [440, 96, 779] : steps.length === 3 ? [93, 438, 784] : [93, 324, 554, 784];

  return (
    <figure className="infra-flow">
      <figcaption>{diagram.title}</figcaption>
      <img className="infra-flow-wide" src={image} width="880" height="100" alt={alt} />
      <ol className="infra-flow-mobile" data-fork={fork}>
        {steps.map(([name, note], index) => (
          <li key={name}>
            <svg viewBox={`${centers[index] - 27} 3 54 54`} aria-hidden="true">
              <image href={image} width="880" height="100" />
            </svg>
            <div><strong>{name}</strong><br />{note}</div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
