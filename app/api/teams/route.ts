
import { NextRequest, NextResponse } from "next/server";
import {
  getTeams,
  createTeam,
} from "@/lib/data-access";

export async function GET() {
  const teams = await getTeams();
  return NextResponse.json(teams);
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

  const { name, slug, description, logo, city } = body;

  if (
    typeof name !== "string" ||
    typeof slug !== "string" ||
    typeof description !== "string" ||
    typeof city !== "string" ||
    !name.trim() ||
    !slug.trim() ||
    !description.trim() ||
    !city.trim()
  ) {
    return NextResponse.json(
      { error: "Missing or invalid required fields" },
      { status: 400 }
    );
  }

  const teams = await getTeams();

  const slugExists = teams.some((team) => team.slug === slug);

  if (slugExists) {
    return NextResponse.json(
      { error: "A team with this slug already exists" },
      { status: 409 }
    );
  }

  const newTeam = await createTeam({
    name,
    slug,
    description,
    logo: typeof logo === "string" ? logo : "",
    city,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    points: 0,
  });

  return NextResponse.json(newTeam, { status: 201 });
}
