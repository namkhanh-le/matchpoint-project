
export type Team = {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo: string;
  city: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  points: number;
};

export type MatchStatus = "scheduled" | "ongoing" | "completed";

export type Match = {
  id: string;
  date: string;
  homeTeamId: number;
  awayTeamId: number;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
};

export const teams: Team[] = [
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

export const matches: Match[] = [
  {
    id: "match-1",
    homeTeamId: 1,
    awayTeamId: 2,
    homeScore: 2,
    awayScore: 1,
    date: "2026-11-15",
    status: "completed",
  },
  {
    id: "match-2",
    homeTeamId: 3,
    awayTeamId: 4,
    homeScore: 0,
    awayScore: 0,
    date: "2026-11-22",
    status: "scheduled",
  },
  {
    id: "match-3",
    homeTeamId: 2,
    awayTeamId: 3,
    homeScore: 1,
    awayScore: 1,
    date: "2026-11-29",
    status: "scheduled",
  },
];
