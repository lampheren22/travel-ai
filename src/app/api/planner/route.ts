import { OpenAI } from "openai";
import { NextRequest } from "next/server";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: "OpenAI API key not configured" }, { status: 503 });
  }

  const form = await req.json();

  const prompt = `Create a detailed ${form.duration}-day travel itinerary for ${form.destination}.

Trip details:
- Budget: $${form.budget} USD total for ${form.travelers} traveler(s)
- Travel style: ${form.style?.join(", ") || "general"}
- Interests: ${form.interests?.join(", ") || "general sightseeing"}
- Food preferences: ${form.foodPref || "no restrictions"}
- Accommodation: ${form.hotelPref || "comfortable mid-range"}

Return a JSON object with this exact structure:
{
  "title": "Trip title",
  "destination": "Full destination name",
  "summary": "2-sentence trip summary",
  "budgetBreakdown": {
    "flights": number,
    "accommodation": number,
    "food": number,
    "transportation": number,
    "activities": number,
    "shopping": number
  },
  "aiTips": ["tip1", "tip2", "tip3"],
  "days": [
    {
      "day": 1,
      "title": "Day theme",
      "date": "Day 1",
      "activities": [
        {
          "time": "09:00",
          "title": "Activity name",
          "type": "attraction|food|accommodation|transportation|experience|shopping",
          "cost": number,
          "icon": "emoji",
          "description": "1-sentence description"
        }
      ]
    }
  ]
}

Make it realistic, specific, and locally authentic. Include mix of popular and hidden gems.
Only return valid JSON, no markdown formatting.`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 4000,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content ?? "{}";
    const itinerary = JSON.parse(content);

    return Response.json({ itinerary });
  } catch (error) {
    console.error("Planner error:", error);
    return Response.json({ error: "Failed to generate itinerary" }, { status: 500 });
  }
}
