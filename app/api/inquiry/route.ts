import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();
  // V produkci: poslat na CRM / email / Slack
  console.log("[inquiry]", data);
  return NextResponse.json({ ok: true });
}
