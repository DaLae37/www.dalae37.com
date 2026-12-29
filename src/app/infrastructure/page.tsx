import type { Metadata } from "next";
import { GithubIcon } from "@/components/icons";
import { CloudDiagram, DetailDiagram, DiagramFrame, HomeDiagram, ServiceDiagram } from "@/components/infrastructure-diagrams";
import { PageHeading } from "@/components/page-heading";
import { PdfActions } from "@/components/pdf-actions";
import infrastructure from "@/data/infrastructure.json";

export const metadata: Metadata = {
  title: "인프라",
  description: "홈 서버 배치, 클라우드 자원과 dalae37.com의 서비스별 요청 경로",
};

function RequestFlow() {
  const { flow } = infrastructure;
  const messages = [
    ...flow.steps.map(({ from, to, request }) => ({ from, to, label: request })),
    ...flow.steps.toReversed().map(({ from, to, response }) => ({ from: to, to: from, label: response })),
  ];

  return (
    <figure className="infrastructure-flow">
      <figcaption><code>{flow.name}</code> 요청과 HTML 응답</figcaption>
      <DiagramFrame title="서비스 요청 흐름도">
        <img src="/architecture/www-infrastructure.svg" width="740" height="440" alt="브라우저에서 Cloudflare Tunnel과 cloudflared를 거쳐 Next.js로 요청 전달. HTML은 역순으로 반환" />
      </DiagramFrame>
      <details>
        <summary>요청과 응답을 텍스트로 보기</summary>
        <ol>
          {messages.map(({ from, to, label }) => (
            <li key={`${from}-${to}`}>{from} → {to} ({label})</li>
          ))}
        </ol>
      </details>
    </figure>
  );
}

function DetailRows({ rows }: { rows: string[][] }) {
  return (
    <dl className="infrastructure-relations">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function InfrastructurePage() {
  const { home, cloud, services, commit } = infrastructure;

  return (
    <div className="section-shell page-stack infrastructure-page">
      <PageHeading
        title="인프라"
        action={
          <div className="document-actions">
            <a
              className="infrastructure-repository"
              href="https://github.com/DaLae37/Infrastructure"
              target="_blank"
              rel="noreferrer noopener"
            >
              <GithubIcon />
              Infrastructure 저장소
            </a>
            <PdfActions path="/infrastructure/infrastructure.pdf" title="인프라구조" openLabel="인프라구조 PDF" />
          </div>
        }
      />

      <div className="infrastructure-overview">
        <section className="infrastructure-section" aria-labelledby="home-title">
          <h2 id="home-title">홈 서버</h2>
          <div className="infrastructure-panel">
            <HomeDiagram />
            <DetailDiagram name="home-network" title="홈 서버 네트워크 구성도"
              alt="외부 클라이언트에서 인터넷과 라우터를 거쳐 홈 LAN의 통합 서버와 개발용 Mac mini에 연결" />
            <DetailDiagram name="home-deployment" title="홈 서버 배포 구성"
              alt="통합 서버의 Proxmox에서 Ubuntu VM과 TrueNAS VM 실행. Ubuntu VM의 Docker에서 Immich 실행" />
            <details>
              <summary>홈 서버 자원과 역할</summary>
              <DetailRows rows={home.rows} />
            </details>
          </div>
        </section>
        <section className="infrastructure-section" aria-labelledby="cloud-title">
          <h2 id="cloud-title">클라우드 자원</h2>
          <div className="infrastructure-panel">
            <CloudDiagram />
            <DetailDiagram name="cloud-network" title="클라우드 네트워크 구성도"
              alt="웹사이트와 TQQQ는 Cloudflare Tunnel을 통해 각각의 cloudflared로 연결. 공통 프록시에서 API 요청은 Compute Engine으로, 정적 파일 요청은 CloudFront로 전달" />
            <DetailDiagram name="cloud-deployment" title="클라우드 배포 구성"
              alt="웹사이트는 ECS Fargate의 같은 태스크에 cloudflared와 Next.js 배치. TQQQ는 별도 클러스터에서 대시보드와 cloudflared를 같은 태스크에, 엔진을 별도 태스크에 배치. API Nginx와 Sport API는 Docker Compose, 팀 카드는 Lambda, 정적 리소스는 CloudFront와 S3 사용" />
            <details>
              <summary>공급자별 자원과 서비스 배치</summary>
              {cloud.map(({ provider, rows }) => (
                <div key={provider}><h3>{provider}</h3><DetailRows rows={rows} /></div>
              ))}
            </details>
          </div>
        </section>
      </div>

      <section className="infrastructure-section" aria-labelledby="services-title">
        <h2 id="services-title">서비스 아키텍처</h2>
        <nav className="infrastructure-index" aria-label="서비스별 도면">
          {services.map(({ key, domain, overview }) => (
            <a key={key} href={`#service-${key}`}><strong>{domain}</strong><span>{overview}</span></a>
          ))}
        </nav>
        {services.map(({ key, domain, description, diagrams, rows }) => (
          <article key={key} className="infrastructure-panel infrastructure-service" aria-labelledby={`service-${key}`}>
            <header>
              <h3 id={`service-${key}`}>{domain}</h3>
              <p>{description}</p>
            </header>
            {diagrams.map((diagram) => <ServiceDiagram key={diagram.title} diagram={diagram} />)}
            <details>
              <summary>요청 경로와 배포 상세</summary>
              <DetailRows rows={rows} />
              {key === "www" && <RequestFlow />}
            </details>
          </article>
        ))}
      </section>

      {commit && (
        <p className="infrastructure-source">
          <a href={`https://github.com/DaLae37/Infrastructure/tree/${commit}/docs/architecture`}>
            공개 인프라 모델
          </a>
        </p>
      )}
    </div>
  );
}
