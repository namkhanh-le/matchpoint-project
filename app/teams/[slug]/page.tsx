import Link from "next/link";
import { matches, teams } from "@/lib/data";
import { notFound } from "next/navigation";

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
  const team = teams.find((item) => item.slug === slug);
  if (!team) {
    notFound();
  }

  return {
    title: team ? `${team.name} | MatchPoint` : "Team not found | MatchPoint",
  };
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { slug } = await params;
  const team = teams.find((item) => item.slug === slug);

  if (!team) {
    return (
      <main>
        <h1>Team not found</h1>
        <Link href="/league">Back to league</Link>
      </main>
    );
  }

  const teamMatches = matches.filter(
    (match) =>
      match.homeTeamId === team.id || match.awayTeamId === team.id
  );

  return (
    <main>
      <h1>{team.name}</h1>
      <p>{team.description}</p>
      <p>City: {team.city}</p>

      <h2>League statistics</h2>
      <p>Played: {team.played}</p>
      <p>Won: {team.won}</p>
      <p>Drawn: {team.drawn}</p>
      <p>Lost: {team.lost}</p>
      <p>Points: {team.points}</p>

      <h2>Match history</h2>

      {teamMatches.length === 0 ? (
        <p>No matches found.</p>
      ) : (
        teamMatches.map((match) => {
          const homeTeam = teams.find(
            (item) => item.id === match.homeTeamId
          );
          const awayTeam = teams.find(
            (item) => item.id === match.awayTeamId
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
        })
      )}

      <Link href="/league">Back to league</Link>
    </main>
  );
}