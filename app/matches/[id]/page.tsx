
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getMatchById,
  getTeams,
} from "@/lib/data-access";

type MatchPageProps = {
  params: Promise<{ id: string }>;
};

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
    title: `${homeTeam?.name} vs ${awayTeam?.name} | MatchPoint`,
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
      <h1>
        {homeTeam?.name} vs {awayTeam?.name}
      </h1>

      <p>Date: {match.date}</p>
      <p>Status: {match.status}</p>

      {match.status === "completed" && (
        <h2>
          {match.homeScore} - {match.awayScore}
        </h2>
      )}

      <Link href="/league">Back to league</Link>
    </main>
  );
}
