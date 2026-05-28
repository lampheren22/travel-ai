import { NextRequest } from "next/server";
import { searchFlights, searchFlexibleDates } from "@/lib/amadeus";
import { flights as mockFlights } from "@/lib/data";

export async function POST(req: NextRequest) {
  const { origin, destination, departureDate, adults, type } = await req.json();

  // Fallback to mock data if Amadeus not configured
  if (!process.env.AMADEUS_CLIENT_ID || !process.env.AMADEUS_CLIENT_SECRET) {
    if (type === "flexible") {
      return Response.json({ dates: [] });
    }
    return Response.json({ flights: mockFlights });
  }

  try {
    if (type === "flexible") {
      const dates = await searchFlexibleDates({
        origin,
        destination,
        month: departureDate,
      });
      return Response.json({ dates });
    }

    const results = await searchFlights({
      origin,
      destination,
      departureDate,
      adults: adults ?? 1,
    });

    return Response.json({ flights: results });
  } catch (error) {
    console.error("Flight search error:", error);
    // Graceful fallback to mock data
    return Response.json({ flights: mockFlights, fromCache: true });
  }
}
