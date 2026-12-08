
import "server-only";

import {
  teams,
  matches,
  type Team,
  type Match,
} from "@/lib/data";

// READ OPERATIONS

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

// WRITE OPERATIONS

export async function createTeam(
  teamData: Omit<Team, "id">
): Promise<Team> {
  const newId =
    teams.length > 0
      ? Math.max(...teams.map((team) => team.id)) + 1
      : 1;

  const newTeam: Team = {
    id: newId,
    ...teamData,
  };

  teams.push(newTeam);

  return newTeam;
}

export async function createMatch(
  matchData: Omit<Match, "id">
): Promise<Match> {
  const newMatch: Match = {
    id: `match-${Date.now()}`,
    ...matchData,
  };

  matches.push(newMatch);

  return newMatch;
}
