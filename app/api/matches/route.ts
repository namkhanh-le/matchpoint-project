import { matches } from "@/lib/data";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(matches);
}