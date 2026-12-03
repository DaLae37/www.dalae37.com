import type { Metadata } from "next";
import { CloudDiagram, HomeDiagram, ServiceDiagram } from "@/components/infrastructure-diagrams";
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
      <div className="infrastructure-diagram" role="region" aria-label="서비스 요청 흐름도" tabIndex={0}>
        <img src="/architecture/www-infrastructure.svg" alt="브라우저부터 Next.js까지의 요청과 HTML 응답 순서" />
      </div>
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
              className="button"
              href="https://github.com/DaLae37/Infrastructure"
              target="_blank"
              rel="noreferrer noopener"
            >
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
            <details>
              <summary>홈 서버 배치 설계</summary>
              <DetailRows rows={home.vms} />
            </details>
          </div>
        </section>
        <section className="infrastructure-section" aria-labelledby="cloud-title">
          <h2 id="cloud-title">클라우드 자원</h2>
          <div className="infrastructure-panel">
            <CloudDiagram />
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

      <p className="infrastructure-source">
        <a href={`https://github.com/DaLae37/Infrastructure/tree/${commit}/docs/architecture`}>
          공개 인프라 모델
        </a>
      </p>
    </div>
  );
}
