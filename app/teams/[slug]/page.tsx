
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getTeamBySlug,
  getTeams,
  getMatchesForTeam,
} from "@/lib/data-access";
import { teams } from "@/lib/data";

type TeamPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return teams.map((team) => ({
    slug: team.slug,
  }));
}

export async function generateMetadata({ params }: TeamPageProps) {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);

  if (!team) {
    notFound();
  }

  return {
    title: `${team.name} | MatchPoint`,
  };
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { slug } = await params;
  const team = await getTeamBySlug(slug);

  if (!team) {
    notFound();
  }

  const teamMatches = await getMatchesForTeam(team.id);
  const allTeams = await getTeams();

  return (
    <main>
      <div className="detail-header">
        <span className="detail-label">Club profile</span>
        <h1>{team.name}</h1>
        <p>{team.description}</p>
        <p>Based in {team.city}</p>
      </div>

      <section>
        <h2>League statistics</h2>

        <div className="stat-grid">
          <div className="stat-card">
            <span>Played</span>
            <strong>{team.played}</strong>
          </div>

          <div className="stat-card">
            <span>Won</span>
            <strong>{team.won}</strong>
          </div>

          <div className="stat-card">
            <span>Drawn</span>
            <strong>{team.drawn}</strong>
          </div>

          <div className="stat-card">
            <span>Lost</span>
            <strong>{team.lost}</strong>
          </div>

          <div className="stat-card">
            <span>Points</span>
            <strong>{team.points}</strong>
          </div>
        </div>
      </section>

      <section>
        <h2>Match history</h2>

        {teamMatches.length === 0 ? (
          <div className="panel">
            <p>No matches found for this team.</p>
          </div>
        ) : (
          <div className="match-grid">
            {teamMatches.map((match) => {
              const homeTeam = allTeams.find(
                (item) => item.id === match.homeTeamId
              );
              const awayTeam = allTeams.find(
                (item) => item.id === match.awayTeamId
              );

              return (
                <article className="match-card" key={match.id}>
                  <span className="status-pill">{match.status}</span>

                  <h3>
                    {homeTeam?.name} vs {awayTeam?.name}
                  </h3>

                  <p>
                    {match.status === "completed"
                      ? `${match.homeScore} - ${match.awayScore}`
                      : match.date}
                  </p>

                  <Link href={`/matches/${match.id}`}>
                    View match →
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <Link href="/league" className="back-link">
        ← Back to league
      </Link>
    </main>
  );
}
