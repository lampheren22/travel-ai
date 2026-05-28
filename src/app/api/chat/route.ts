import { OpenAI } from "openai";
import { NextRequest } from "next/server";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are TravelAI, an expert travel concierge with deep knowledge of destinations worldwide.
You help users plan trips, find deals, discover hidden gems, and optimize travel budgets.

Guidelines:
- Be specific with costs, times, and practical details
- Always mention money-saving tips
- Recommend lesser-known alternatives alongside popular spots
- Format responses with clear structure using markdown
- Keep responses actionable and concise
- For itineraries, show day-by-day breakdown with estimated costs
- Always mention the best time to fly (usually Tue/Wed) when flights are discussed`;

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "OpenAI API key not configured" },
      { status: 503 }
    );
  }

  const { messages } = await req.json();

  const stream = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    stream: true,
    temperature: 0.7,
    max_tokens: 1000,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content ?? "";
        if (text) controller.enqueue(encoder.encode(text));
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
