import { NextResponse } from "next/server";
import { servicesPage } from "@/data";

export async function GET() {
  return NextResponse.json(servicesPage);
}
