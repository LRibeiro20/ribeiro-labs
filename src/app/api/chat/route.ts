import { NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { message, history } = body;
    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "A message is required." }, { status: 400 });
    }

    const apiUrl = (process.env.AI_PROXY_TARGET || "http://127.0.0.1:8000").replace(/\/+$/, "");
    const response = await fetch(`${apiUrl}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message, history }),
      signal: AbortSignal.timeout(55_000),
    });

    if (!response.ok) {
      console.error("AI server returned an error:", {
        status: response.status,
        contentType: response.headers.get("content-type"),
      });
      return NextResponse.json({ error: "The AI server could not complete the request." }, { status: 502 });
    }

    const responseText = await response.text();
    if (!responseText.trim()) {
      console.error("AI server returned an empty successful response.");
      return NextResponse.json({ error: "The AI server returned an empty response." }, { status: 502 });
    }

    try {
      return NextResponse.json(JSON.parse(responseText));
    } catch {
      // Accept plain-text success responses as chat replies too.
      return NextResponse.json({ reply: responseText });
    }
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      console.error("AI server request timed out.");
      return NextResponse.json({ error: "The AI server took too long to respond. Please try again." }, { status: 504 });
    }

    console.error("Chat API proxy error:", error);
    return NextResponse.json({ error: "Could not reach the AI server." }, { status: 502 });
  }
}
