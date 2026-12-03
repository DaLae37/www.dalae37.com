import infrastructure from "@/data/infrastructure.json";

type Diagram = { title: string; steps: string[][]; image?: string; fork?: boolean };

function NodeBox({ x, y, width, label, note, tone = "blue" }: {
  x: number; y: number; width: number; label: string; note?: string; tone?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`} className={`infra-node infra-node-${tone}`}>
      <rect width={width} height={note ? 60 : 40} rx="6" />
      <text x={width / 2} y="25" textAnchor="middle">{label}</text>
      {note && <text className="infra-note" x={width / 2} y="45" textAnchor="middle">{note}</text>}
    </g>
  );
}

export function HomeDiagram() {
  const { network, host, vms, workloads } = infrastructure.home;
  return (
    <svg className="infra-map" viewBox="0 0 400 284" role="img"
      aria-label={`홈 LAN에 ${network.join(", ")} 연결. ${host.join("의 ")}에 ${vms.map(([vm, role]) => `${vm}, ${role}`).join(". ")}`}>
      <rect className="infra-boundary" x="3" y="3" width="394" height="278" rx="10" />
      <text className="infra-group-title" x="17" y="29">홈 LAN</text>
      <path className="infra-wire" d="M132 66H216 M76 86V115" />
      <NodeBox x={17} y={46} width={115} label={network[0]} />
      <NodeBox x={216} y={46} width={162} label={network[2]} tone="neutral" />
      <rect className="infra-boundary" x="17" y="115" width="366" height="153" rx="8" />
      <text className="infra-group-title" x="31" y="140">{host[0]}</text>
      <rect className="infra-host" x="28" y="152" width="344" height="105" rx="6" />
      <text className="infra-group-title" x="41" y="176">{host[1]}</text>
      <NodeBox x={39} y={187} width={155} label={vms[0][0]} note={workloads.join(" · ")} tone="violet" />
      <NodeBox x={206} y={187} width={154} label={vms[1][0]} note="NAS 스토리지" tone="teal" />
    </svg>
  );
}

export function CloudDiagram() {
  return (
    <div className="infra-cloud-map">
      {infrastructure.cloud.map(({ provider, rows }) => (
        <div key={provider}>
          <h3>{provider}</h3>
          <ul>{rows.map(([name]) => <li key={name}>{name}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

function FlowDrawing({ diagram, mobile }: { diagram: Diagram; mobile?: boolean }) {
  const { steps, fork } = diagram;
  const boxWidth = mobile ? 260 : 210;
  const stepX = boxWidth + 32;
  const stepY = 84;
  const width = mobile ? 300 : (fork ? 2 : steps.length) * stepX - 32 + 4;
  const height = mobile ? steps.length * stepY - 20 : fork ? stepY + 64 : 64;
  const positions = steps.map((_, i) => {
    if (mobile) return { x: fork && i > 0 ? 38 : 20, y: i * stepY + 2 };
    if (fork) return { x: i === 0 ? 2 : stepX + 2, y: i === 0 ? 44 : (i - 1) * stepY + 2 };
    return { x: i * stepX + 2, y: 2 };
  });
  const label = fork
    ? `${steps[0].join(", ")}. ${steps.slice(1).map((step) => step.join(", ")).join(". ")}`
    : steps.map((step) => step.join(", ")).join(" → ");
  return (
    <svg className={mobile ? "infra-flow-mobile" : "infra-flow-wide"} viewBox={`0 0 ${width} ${height}`}
      width={width} height={height} role="img" aria-label={label}>
      {positions.slice(1).map(({ x, y }, index) => {
        const from = positions[fork ? 0 : index];
        if (mobile && !fork) {
          const cx = x + boxWidth / 2;
          return <path key={index} className="infra-wire" d={`M${cx} ${from.y + 60}V${y - 2}m-4 -5 4 5 4 -5`} />;
        }
        const cy = y + 30;
        const path = mobile
          ? `M${from.x + 10} ${from.y + 60}V${cy}H${x - 2}`
          : `M${from.x + boxWidth} ${from.y + 30}h15V${cy}H${x - 2}`;
        return <path key={index} className="infra-wire" d={`${path}m-5 -4 5 4 -5 4`} />;
      })}
      {steps.map(([name, note], index) => (
        <NodeBox key={name} {...positions[index]} width={boxWidth} label={name} note={note}
          tone={index === 0 ? "neutral" : index === steps.length - 1 ? "teal" : "blue"} />
      ))}
    </svg>
  );
}

export function ServiceDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <figure className="infra-flow">
      <figcaption>{diagram.title}</figcaption>
      {diagram.image
        ? <img className="infra-flow-wide" src={diagram.image} width="870" height="82" alt={diagram.steps.map((step) => step.join(", ")).join(" → ")} />
        : <FlowDrawing diagram={diagram} />}
      <FlowDrawing diagram={diagram} mobile />
    </figure>
  );
}
