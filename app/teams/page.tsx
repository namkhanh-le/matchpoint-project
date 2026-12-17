
import Link from "next/link";
import { getTeams } from "@/lib/data-access";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Teams | MatchPoint",
};

export default async function TeamsPage() {
  const teams = await getTeams();

  return (
    <main>
      <h1>Teams</h1>
      <p>Explore the clubs competing in the league.</p>

      {teams.length === 0 ? (
        <div className="panel">
          <p>No teams are currently available.</p>
        </div>
      ) : (
        <div className="match-grid">
          {teams.map((team) => (
            <article className="match-card" key={team.id}>
              <h3>{team.name}</h3>
              <p>{team.city}</p>
              <p>{team.description}</p>

              <Link href={`/teams/${team.slug}`}>
                View team →
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
