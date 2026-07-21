import { NextResponse } from "next/server";

interface BookingPayload {
  name?: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  message?: string;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as BookingPayload;

  if (!body.name || !body.eventType) {
    return NextResponse.json(
      { ok: false, error: "Name and event type are required." },
      { status: 400 }
    );
  }

  // TODO: persist to a database or forward to an email / CRM service.
  return NextResponse.json({
    ok: true,
    message: "Thanks! We'll be in touch shortly to confirm your consultation.",
    received: body,
  });
}
