
import type { MatchStatus } from "@/lib/data";

type TeamInput = {
  name: string;
  slug: string;
  description: string;
  logo: string;
  city: string;
};

type MatchInput = {
  homeTeamId: number;
  awayTeamId: number;
  date: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
};

type ValidationResult<T> =
  | { valid: true; data: T }
  | { valid: false; errors: Record<string, string> };

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateTeamInput(body: unknown): ValidationResult<TeamInput> {
  const errors: Record<string, string> = {};

  if (!isObject(body)) {
    return { valid: false, errors: { body: "A valid object is required" } };
  }

  if (typeof body.name !== "string" || !body.name.trim()) {
    errors.name = "Name is required";
  }

  if (typeof body.slug !== "string" || !body.slug.trim()) {
    errors.slug = "Slug is required";
  }

  if (typeof body.description !== "string" || !body.description.trim()) {
    errors.description = "Description is required";
  }

  if (typeof body.city !== "string" || !body.city.trim()) {
    errors.city = "City is required";
  }

  if (body.logo !== undefined && typeof body.logo !== "string") {
    errors.logo = "Logo must be a string";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      name: (body.name as string).trim(),
      slug: (body.slug as string).trim(),
      description: (body.description as string).trim(),
      logo: typeof body.logo === "string" ? body.logo : "",
      city: (body.city as string).trim(),
    },
  };
}

export function validateMatchInput(body: unknown): ValidationResult<MatchInput> {
  const errors: Record<string, string> = {};

  if (!isObject(body)) {
    return { valid: false, errors: { body: "A valid object is required" } };
  }

  if (!Number.isInteger(body.homeTeamId)) {
    errors.homeTeamId = "Home team ID must be an integer";
  }

  if (!Number.isInteger(body.awayTeamId)) {
    errors.awayTeamId = "Away team ID must be an integer";
  }

  if (
    typeof body.date !== "string" ||
    !body.date.trim() ||
    Number.isNaN(Date.parse(body.date))
  ) {
    errors.date = "A valid date is required";
  }

  if (!Number.isInteger(body.homeScore) || (body.homeScore as number) < 0) {
    errors.homeScore = "Home score must be a non-negative integer";
  }

  if (!Number.isInteger(body.awayScore) || (body.awayScore as number) < 0) {
    errors.awayScore = "Away score must be a non-negative integer";
  }

  if (
    body.status !== "scheduled" &&
    body.status !== "ongoing" &&
    body.status !== "completed"
  ) {
    errors.status = "Status must be scheduled, ongoing, or completed";
  }

  if (
    Number.isInteger(body.homeTeamId) &&
    Number.isInteger(body.awayTeamId) &&
    body.homeTeamId === body.awayTeamId
  ) {
    errors.awayTeamId = "A team cannot play against itself";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: {
      homeTeamId: body.homeTeamId as number,
      awayTeamId: body.awayTeamId as number,
      date: body.date as string,
      homeScore: body.homeScore as number,
      awayScore: body.awayScore as number,
      status: body.status as MatchStatus,
    },
  };
}
