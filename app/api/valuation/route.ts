import { NextResponse } from "next/server";
import { createValuation } from "@/lib/nemovizor";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await createValuation(body);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Unknown error" },
      { status: 500 },
    );
  }
}
