import infrastructure from "@/data/infrastructure.json";

type Diagram = { title: string; steps: string[][]; image: string; fork?: boolean };

export function HomeDiagram() {
  const { network, host, workloads } = infrastructure.home;
  return (
    <div className="infra-home">
      <img src="/architecture/home.svg" width="520" height="398" alt="홈 LAN의 라우터에 통합 서버와 개발용 Mac mini 연결" />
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
      <img src="/architecture/cloud-aws.svg" width="526" height="418"
        alt="AWS EC2에서 Lambda로 팀 카드 요청, ECS Fargate와 RDS PostgreSQL을 이용한 TQQQ 배포 설계, CloudFront 캐시 미스 시 S3 조회" />
      <img src="/architecture/cloud-providers.svg" width="350" height="418"
        alt="Google Cloud의 Sport API, Cloudflare 도메인 연결과 TQQQ 터널, Azure SQL Database 연동 예정" />
    </div>
  );
}

export function DetailDiagram({ name, title, alt }: { name: string; title: string; alt: string }) {
  return (
    <details>
      <summary>{title}</summary>
      <div className="infrastructure-diagram" role="region" aria-label={title} tabIndex={0}>
        <img src={`/architecture/${name}.svg`} width="880" height="418" loading="lazy" alt={alt} />
      </div>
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
