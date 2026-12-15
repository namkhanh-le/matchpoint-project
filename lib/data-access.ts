import "server-only";

import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import type { Team, Match } from "@/lib/data";

// Convert database records into the existing frontend types.
function formatMatch(match: {
  id: string;
  date: Date;
  homeTeamId: number;
  awayTeamId: number;
  homeScore: number;
  awayScore: number;
  status: string;
}): Match {
  return {
    ...match,
    date: match.date.toISOString().slice(0, 10),
    status: match.status as Match["status"],
  };
}

function isPrismaError(
  error: unknown,
  code: string
): boolean {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === code
  );
}

// READ OPERATIONS

export async function getTeams(): Promise<Team[]> {
  return prisma.team.findMany({
    orderBy: { id: "asc" },
  });
}

export async function getTeamBySlug(
  slug: string
): Promise<Team | undefined> {
  return (await prisma.team.findUnique({ where: { slug } })) ?? undefined;
}

export async function getTeamById(
  id: number
): Promise<Team | undefined> {
  return (await prisma.team.findUnique({ where: { id } })) ?? undefined;
}

export async function getMatches(): Promise<Match[]> {
  const matches = await prisma.match.findMany({
    orderBy: { date: "asc" },
  });

  return matches.map(formatMatch);
}

export async function getMatchById(
  id: string
): Promise<Match | undefined> {
  const match = await prisma.match.findUnique({ where: { id } });

  return match ? formatMatch(match) : undefined;
}

export async function getMatchesForTeam(
  teamId: number
): Promise<Match[]> {
  const matches = await prisma.match.findMany({
    where: {
      OR: [
        { homeTeamId: teamId },
        { awayTeamId: teamId },
      ],
    },
    orderBy: { date: "asc" },
  });

  return matches.map(formatMatch);
}

// WRITE OPERATIONS

export async function createTeam(
  teamData: Omit<Team, "id">
): Promise<Team> {
  return prisma.team.create({ data: teamData });
}

export async function updateTeam(
  id: number,
  teamData: Partial<Omit<Team, "id">>
): Promise<Team | undefined> {
  try {
    return await prisma.team.update({
      where: { id },
      data: teamData,
    });
  } catch (error) {
    if (isPrismaError(error, "P2025")) return undefined;
    throw error;
  }
}

export async function deleteTeam(id: number): Promise<boolean> {
  try {
    await prisma.team.delete({ where: { id } });
    return true;
  } catch (error) {
    if (
      isPrismaError(error, "P2025") ||
      isPrismaError(error, "P2003")
    ) {
      return false;
    }
    throw error;
  }
}

export async function createMatch(
  matchData: Omit<Match, "id">
): Promise<Match> {
  const match = await prisma.match.create({
    data: {
      ...matchData,
      date: new Date(matchData.date),
    },
  });

  return formatMatch(match);
}

export async function updateMatch(
  id: string,
  matchData: Partial<Omit<Match, "id">>
): Promise<Match | undefined> {
  try {
    const { date, ...otherData } = matchData;

    const match = await prisma.match.update({
      where: { id },
      data: {
        ...otherData,
        ...(date !== undefined ? { date: new Date(date) } : {}),
      },
    });

    return formatMatch(match);
  } catch (error) {
    if (isPrismaError(error, "P2025")) return undefined;
    throw error;
  }
}

export async function deleteMatch(id: string): Promise<boolean> {
  try {
    await prisma.match.delete({ where: { id } });
    return true;
  } catch (error) {
    if (isPrismaError(error, "P2025")) return false;
    throw error;
  }
}