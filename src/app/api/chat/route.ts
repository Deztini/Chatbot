import { NextResponse } from "next/server";

export async function POST(req: NextResponse) {
  const { message } = await req.json();
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GOOGLE_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: message }],
        }),
      }
    );
    if (!response.ok) throw new Error("Failed to generate content");

    const data = await response.json();
    const reply = data?.candidates[0]?.content.parts[0]?.text || "No response";

    return NextResponse.json({ reply }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 }
    );
  }
}
