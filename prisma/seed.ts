
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const teams = [
    {
      id: 1,
      name: "Arsenal",
      slug: "arsenal",
      description: "A North London football club competing in the Premier League.",
      logo: "/teams/arsenal.png",
      city: "London",
      played: 10,
      won: 7,
      drawn: 2,
      lost: 1,
      points: 23,
    },
    {
      id: 2,
      name: "Liverpool",
      slug: "liverpool",
      description: "A historic football club based in Liverpool.",
      logo: "/teams/liverpool.png",
      city: "Liverpool",
      played: 10,
      won: 7,
      drawn: 1,
      lost: 2,
      points: 22,
    },
    {
      id: 3,
      name: "Manchester City",
      slug: "manchester-city",
      description: "A Manchester football club competing in the Premier League.",
      logo: "/teams/manchester-city.png",
      city: "Manchester",
      played: 10,
      won: 7,
      drawn: 1,
      lost: 2,
      points: 22,
    },
    {
      id: 4,
      name: "Chelsea",
      slug: "chelsea",
      description: "A West London football club competing in the Premier League.",
      logo: "/teams/chelsea.png",
      city: "London",
      played: 10,
      won: 5,
      drawn: 2,
      lost: 3,
      points: 17,
    },
  ];

  for (const team of teams) {
    await prisma.team.upsert({
      where: { slug: team.slug },
      update: team,
      create: team,
    });
  }

  const matches = [
    {
      id: "match-1",
      homeTeamId: 1,
      awayTeamId: 2,
      homeScore: 2,
      awayScore: 1,
      date: new Date("2026-11-15"),
      status: "completed" as const,
    },
    {
      id: "match-2",
      homeTeamId: 3,
      awayTeamId: 4,
      homeScore: 0,
      awayScore: 0,
      date: new Date("2026-11-22"),
      status: "scheduled" as const,
    },
    {
      id: "match-3",
      homeTeamId: 2,
      awayTeamId: 3,
      homeScore: 1,
      awayScore: 1,
      date: new Date("2026-11-29"),
      status: "scheduled" as const,
    },
  ];

  for (const match of matches) {
    await prisma.match.upsert({
      where: { id: match.id },
      update: match,
      create: match,
    });
  }

    await prisma.$executeRaw`
    SELECT setval(
      pg_get_serial_sequence('"Team"', 'id'),
      COALESCE((SELECT MAX(id) FROM "Team"), 1),
      true
    )
  `;
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });