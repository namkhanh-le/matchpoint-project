
import Link from "next/link";
import { getMatches, getTeams } from "@/lib/data-access";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const matches = await getMatches();
  const teams = await getTeams();

  return (
    <main>
      <h1>MatchPoint</h1>
      <p>Your home for league results, teams and fixtures.</p>

      <h2>Recent and upcoming matches</h2>

      <div>
        {matches.map((match) => {
          const homeTeam = teams.find(
            (team) => team.id === match.homeTeamId
          );
          const awayTeam = teams.find(
            (team) => team.id === match.awayTeamId
          );

          return (
            <article key={match.id}>
              <h3>
                {homeTeam?.name} vs {awayTeam?.name}
              </h3>

              <p>
                {match.status === "completed"
                  ? `${match.homeScore} - ${match.awayScore}`
                  : match.date}
              </p>

              <Link href={`/matches/${match.id}`}>View match</Link>
            </article>
          );
        })}
      </div>

      <Link href="/league">Explore the league</Link>
    </main>
  );
}
