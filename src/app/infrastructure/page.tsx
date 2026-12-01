import type { Metadata } from "next";
import { PageHeading } from "@/components/page-heading";
import infrastructure from "@/data/infrastructure.json";
import { resourceUrl } from "@/lib/resource";

export const metadata: Metadata = {
  title: "인프라",
  description: "dalae37.com의 서비스 인프라 구성",
};

export default function InfrastructurePage() {
  const { flow, home } = infrastructure;
  const messages = [
    ...flow.steps.map(({ from, to, request }) => ({ from, to, label: request })),
    ...flow.steps.toReversed().map(({ from, to, response }) => ({ from: to, to: from, label: response })),
  ];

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
            <a
              className="button"
              href={`${resourceUrl("/infrastructure/infrastructure.pdf")}#view=FitH&zoom=page-width&navpanes=0&pagemode=none`}
              target="_blank"
              rel="noreferrer noopener"
            >
              인프라 PDF
            </a>
          </div>
        }
      />

      <section className="infrastructure-section" aria-labelledby="flow-title">
        <div className="infrastructure-section-heading">
          <h2 id="flow-title">서비스 요청 흐름</h2>
          <p>
            <time dateTime={infrastructure.checked_at}>{infrastructure.checked_at}</time>에 공개 경로에서
            HTTP {infrastructure.http_status} 응답과 인프라 페이지 본문을 확인했습니다.
          </p>
        </div>

        <figure className="infrastructure-flow">
          <figcaption><code>{flow.name}</code> 요청이 원본 서버로 전달되는 경로</figcaption>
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
      </section>

      <section className="infrastructure-section" aria-labelledby="deployment-title">
        <div className="infrastructure-section-heading">
          <h2 id="deployment-title">시스템 및 배포 구성</h2>
          <p>Docker Compose에서 두 컨테이너를 같은 웹 EC2에 배치하도록 설정했습니다.</p>
        </div>
        <table className="infrastructure-table" aria-labelledby="deployment-title">
          <thead><tr><th scope="col">컨테이너</th><th scope="col">배포 대상</th></tr></thead>
          <tbody>
            {infrastructure.deployments.map(({ component, system }) => (
              <tr key={component}><th scope="row">{component}</th><td>{system}</td></tr>
            ))}
          </tbody>
        </table>
        <dl className="infrastructure-relations">
          <dt>홈 팀 카드</dt>
          <dd>홈에서는 {home.from} 서버가 {home.to}를 호출해 {home.response}을 받아 표시합니다.</dd>
          <dt>{infrastructure.assets.to}</dt>
          <dd>{infrastructure.assets.request}</dd>
        </dl>
      </section>

      <section className="infrastructure-section" aria-labelledby="plan-title">
        <div className="infrastructure-section-heading">
          <h2 id="plan-title">구축 예정</h2>
          <p>www.dalae37.com에서 사용할 계획입니다.</p>
        </div>
        <ul className="infrastructure-plans">
          {infrastructure.plans.map((name) => <li key={name}>{name}</li>)}
        </ul>
      </section>
      <p className="infrastructure-source">
        모델 기준 커밋{" "}
        <a href={`https://github.com/DaLae37/Infrastructure/tree/${infrastructure.commit}/docs/architecture`}>
          {infrastructure.commit.slice(0, 7)}
        </a>
      </p>
    </div>
  );
}
