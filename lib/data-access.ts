
import "server-only";

import {
  teams,
  matches,
  type Team,
  type Match,
} from "@/lib/data";

export async function getTeams(): Promise<Team[]> {
  return teams;
}

export async function getTeamBySlug(
  slug: string
): Promise<Team | undefined> {
  return teams.find((team) => team.slug === slug);
}

export async function getTeamById(
  id: number
): Promise<Team | undefined> {
  return teams.find((team) => team.id === id);
}

export async function getMatches(): Promise<Match[]> {
  return matches;
}

export async function getMatchById(
  id: string
): Promise<Match | undefined> {
  return matches.find((match) => match.id === id);
}

export async function getMatchesForTeam(
  teamId: number
): Promise<Match[]> {
  return matches.filter(
    (match) =>
      match.homeTeamId === teamId ||
      match.awayTeamId === teamId
  );
}
