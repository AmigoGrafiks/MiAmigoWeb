import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const payload = await req.json();
  console.log("Contact form payload:", payload);
  return NextResponse.json({ ok: true, message: "Payload received" });
}
