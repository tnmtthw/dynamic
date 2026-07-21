import { NextResponse } from "next/server";
import { stats } from "@/data";

export async function GET() {
  return NextResponse.json(stats);
}
