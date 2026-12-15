
import { NextRequest, NextResponse } from "next/server";
import {
  getTeamById,
  updateTeam,
  deleteTeam,
  getMatchesForTeam,
} from "@/lib/data-access";
import { validateTeamInput } from "@/lib/api-validation";
import { Prisma } from "@/generated/prisma/client";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;
  const team = await getTeamById(Number(id));

  if (!team) {
    return NextResponse.json(
      { error: "Team not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(team);
}

export async function PUT(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;
  const teamId = Number(id);

  if (!Number.isInteger(teamId) || teamId <= 0) {
    return NextResponse.json(
      { error: "Invalid team ID" },
      { status: 400 }
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const result = validateTeamInput(body);

  if (!result.valid) {
    return NextResponse.json(
      { errors: result.errors },
      { status: 422 }
    );
  }

  try {
    const updatedTeam = await updateTeam(teamId, result.data);

    if (!updatedTeam) {
      return NextResponse.json(
        { error: "Team not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedTeam);
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return NextResponse.json(
        { error: "A team with this slug already exists" },
        { status: 409 }
      );
    }

    throw error;
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  const { id } = await params;
  const teamId = Number(id);

  if (!Number.isInteger(teamId) || teamId <= 0) {
    return NextResponse.json(
      { error: "Invalid team ID" },
      { status: 400 }
    );
  }

  const matches = await getMatchesForTeam(teamId);

  if (matches.length > 0) {
    return NextResponse.json(
      { error: "Cannot delete a team that has matches" },
      { status: 409 }
    );
  }

  const deleted = await deleteTeam(teamId);

  if (!deleted) {
    return NextResponse.json(
      { error: "Team not found" },
      { status: 404 }
    );
  }

  return new NextResponse(null, { status: 204 });
}
