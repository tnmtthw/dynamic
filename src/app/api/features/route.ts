import { NextResponse } from "next/server";
import { features } from "@/data";

export async function GET() {
  return NextResponse.json(features);
}
