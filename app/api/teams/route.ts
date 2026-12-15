
import { Prisma } from "@/generated/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getTeams, createTeam } from "@/lib/data-access";
import { validateTeamInput } from "@/lib/api-validation";

export async function GET() {
  const teams = await getTeams();
  return NextResponse.json(teams);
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

  const result = validateTeamInput(body);

  if (!result.valid) {
    return NextResponse.json(
      { errors: result.errors },
      { status: 422 }
    );
  }

  try {
    const newTeam = await createTeam({
      ...result.data,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      points: 0,
    });

    return NextResponse.json(newTeam, { status: 201 });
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
