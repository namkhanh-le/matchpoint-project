
import { NextRequest, NextResponse } from "next/server";
import {
  getMatches,
  getTeams,
  createMatch,
} from "@/lib/data-access";
import type { MatchStatus } from "@/lib/data";

export async function GET() {
  const matches = await getMatches();
  return NextResponse.json(matches);
}

export async function POST(request: NextRequest) {
  let body;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const {
    homeTeamId,
    awayTeamId,
    date,
    homeScore,
    awayScore,
    status,
  } = body;

  if (
    !Number.isInteger(homeTeamId) ||
    !Number.isInteger(awayTeamId) ||
    typeof date !== "string" ||
    !date ||
    !Number.isInteger(homeScore) ||
    !Number.isInteger(awayScore) ||
    homeScore < 0 ||
    awayScore < 0 ||
    !["scheduled", "ongoing", "completed"].includes(status)
  ) {
    return NextResponse.json(
      { error: "Invalid match data" },
      { status: 400 }
    );
  }

  if (homeTeamId === awayTeamId) {
    return NextResponse.json(
      { error: "A team cannot play against itself" },
      { status: 400 }
    );
  }

  const teams = await getTeams();

  const homeTeam = teams.find((team) => team.id === homeTeamId);
  const awayTeam = teams.find((team) => team.id === awayTeamId);

  if (!homeTeam || !awayTeam) {
    return NextResponse.json(
      { error: "One or both teams do not exist" },
      { status: 404 }
    );
  }

  const newMatch = await createMatch({
    homeTeamId,
    awayTeamId,
    date,
    homeScore,
    awayScore,
    status: status as MatchStatus,
  });

  return NextResponse.json(newMatch, { status: 201 });
}
