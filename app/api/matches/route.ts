
import { NextRequest, NextResponse } from "next/server";
import { getTeams, getMatches, createMatch } from "@/lib/data-access";
import { validateMatchInput } from "@/lib/api-validation";

export async function GET() {
  const matches = await getMatches();
  return NextResponse.json(matches);
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const result = validateMatchInput(body);

  if (!result.valid) {
    return NextResponse.json(
      { errors: result.errors },
      { status: 422 }
    );
  }

  const teams = await getTeams();

  const homeTeam = teams.find(
    (team) => team.id === result.data.homeTeamId
  );

  const awayTeam = teams.find(
    (team) => team.id === result.data.awayTeamId
  );

  if (!homeTeam || !awayTeam) {
    return NextResponse.json(
      { error: "One or both teams do not exist" },
      { status: 404 }
    );
  }

  const newMatch = await createMatch(result.data);

  return NextResponse.json(newMatch, { status: 201 });
}
