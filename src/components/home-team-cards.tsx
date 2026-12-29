import { Suspense } from "react";
import { connection } from "next/server";
import { fetchLambdaFunctionUrlHtml } from "@/lib/lambda-function-url";

const teamCardFunctionUrl =
  "https://dw2sbx3tcyb5rkho7q7xeb6enu0oprzh.lambda-url.ap-northeast-2.on.aws/";

const teams = [
  {
    id: "samsunglions",
    name: "삼성 라이온즈",
  },
  {
    id: "fcseoul",
    name: "FC서울",
  },
] as const;

type Team = (typeof teams)[number];

function TeamCardFallback({ team, failed = false }: { team: Team; failed?: boolean }) {
  return (
    <div
      className={`home-team-card-placeholder home-team-card-placeholder--${team.id}`}
      role="status"
      aria-busy={!failed}
    >
      {team.name}
      <span>{failed ? "구단 정보를 불러오지 못했습니다." : "구단 정보를 불러오는 중입니다."}</span>
    </div>
  );
}

async function TeamCard({ team }: { team: Team }) {
  await connection();

  try {
    const functionUrl = new URL(teamCardFunctionUrl);
    functionUrl.searchParams.set("team", team.id);
    const html = await fetchLambdaFunctionUrlHtml(functionUrl);

    return (
      <div
        className={`home-team-card home-team-card--${team.id}`}
        aria-label={`${team.name} 팀 정보`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch (error) {
    console.error(
      `Failed to load the ${team.name} home card:`,
      error instanceof Error ? error.message : "Unknown error",
    );

    return <TeamCardFallback team={team} failed />;
  }
}

export function HomeTeamCards() {
  return (
    <div className="home-team-cards" aria-label="응원하는 스포츠 팀">
      {teams.map((team) => (
        <Suspense key={team.id} fallback={<TeamCardFallback team={team} />}>
          <TeamCard team={team} />
        </Suspense>
      ))}
    </div>
  );
}
