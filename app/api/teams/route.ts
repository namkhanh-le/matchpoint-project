import { teams } from "@/lib/data";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(teams);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  const { name, slug, description, logo, city } = body;

  if (!name || !slug || !description || !city) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const slugExists = teams.some((team) => team.slug === slug);

  if (slugExists) {
    return NextResponse.json(
      { error: "A team with this slug already exists" },
      { status: 409 }
    );
  }

  const newTeam = {
    id: Math.max(0, ...teams.map((team) => team.id)) + 1,
    name,
    slug,
    description,
    logo: logo || "",
    city,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    points: 0,
  };

  teams.push(newTeam);

  return NextResponse.json(newTeam, { status: 201 });
}