import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMatchById,
  getTeams,
} from "@/lib/data-access";

type MatchPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: MatchPageProps) {
  const { id } = await params;
  const match = await getMatchById(id);

  if (!match) {
    notFound();
  }

  const teams = await getTeams();
  const homeTeam = teams.find((team) => team.id === match.homeTeamId);
  const awayTeam = teams.find((team) => team.id === match.awayTeamId);

  return {
    title: `${homeTeam?.name} vs ${awayTeam?.name}`,
  };
}

export default async function MatchPage({ params }: MatchPageProps) {
  const { id } = await params;
  const match = await getMatchById(id);

  if (!match) {
    notFound();
  }

  const teams = await getTeams();

  const homeTeam = teams.find((team) => team.id === match.homeTeamId);
  const awayTeam = teams.find((team) => team.id === match.awayTeamId);

  return (
    <main>
      <div className="detail-header">
        <span className="detail-label">Match centre</span>
        <h1>Match details</h1>
        <p>{match.date}</p>
      </div>

      <section className="panel">
        <div style={{ textAlign: "center" }}>
          <span className="status-pill">{match.status}</span>
        </div>

        <div className="score-panel">
          <div className="score-team">
            {homeTeam?.name ?? "Unknown team"}
          </div>

          <div className="score-number">
            {match.status === "completed"
              ? `${match.homeScore} - ${match.awayScore}`
              : "VS"}
          </div>

          <div className="score-team">
            {awayTeam?.name ?? "Unknown team"}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "var(--muted)" }}>
          {match.status === "completed"
            ? "Final score"
            : match.status === "ongoing"
              ? "Match in progress"
              : "Scheduled fixture"}
        </p>
      </section>

      <Link href="/league" className="back-link">
        ← Back to league
      </Link>
    </main>
  );
}
