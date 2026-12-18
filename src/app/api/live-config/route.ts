import { NextResponse } from "next/server";

export async function GET() {
  // This address is used by the browser for a WebSocket connection, so it is
  // public by nature. Keep the setting server-side and expose only this value
  // at runtime instead of baking a NEXT_PUBLIC_* variable into the bundle.
  const aiServerUrl = process.env.AI_SERVER_URL || process.env.AI_PROXY_TARGET;

  return NextResponse.json(
    { aiServerUrl: aiServerUrl || null },
    { headers: { "Cache-Control": "no-store" } },
  );
}
