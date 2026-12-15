
import { NextRequest, NextResponse } from "next/server";
import {
  getMatchById,
  updateMatch,
  deleteMatch,
  getTeams,
} from "@/lib/data-access";
import { validateMatchInput } from "@/lib/api-validation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;
  const match = await getMatchById(id);

  if (!match) {
    return NextResponse.json(
      { error: "Match not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(match);
}

export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;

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

  const updatedMatch = await updateMatch(id, result.data);

  if (!updatedMatch) {
    return NextResponse.json(
      { error: "Match not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(updatedMatch);
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;
  const deleted = await deleteMatch(id);

  if (!deleted) {
    return NextResponse.json(
      { error: "Match not found" },
      { status: 404 }
    );
  }

  return new NextResponse(null, { status: 204 });
}
