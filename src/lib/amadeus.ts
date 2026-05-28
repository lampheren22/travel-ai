const AMADEUS_API_BASE = "https://test.api.amadeus.com/v1";

let cachedToken: { token: string; expires: number } | null = null;

async function getAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expires) {
    return cachedToken.token;
  }

  const res = await fetch(`${AMADEUS_API_BASE}/security/oauth2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.AMADEUS_CLIENT_ID!,
      client_secret: process.env.AMADEUS_CLIENT_SECRET!,
    }),
  });

  if (!res.ok) throw new Error("Failed to get Amadeus token");
  const data = await res.json();

  cachedToken = {
    token: data.access_token,
    expires: Date.now() + (data.expires_in - 60) * 1000,
  };

  return cachedToken.token;
}

export interface FlightOffer {
  id: string;
  airline: string;
  airlineCode: string;
  departure: string;
  arrival: string;
  duration: string;
  stops: number;
  price: number;
  currency: string;
  class: string;
  date: string;
}

export async function searchFlights(params: {
  origin: string;
  destination: string;
  departureDate: string;
  adults?: number;
  currencyCode?: string;
  max?: number;
}): Promise<FlightOffer[]> {
  const token = await getAccessToken();

  const query = new URLSearchParams({
    originLocationCode: params.origin,
    destinationLocationCode: params.destination,
    departureDate: params.departureDate,
    adults: String(params.adults ?? 1),
    currencyCode: params.currencyCode ?? "USD",
    max: String(params.max ?? 10),
    nonStop: "false",
  });

  const res = await fetch(
    `https://test.api.amadeus.com/v2/shopping/flight-offers?${query}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Amadeus search failed: ${err}`);
  }

  const data = await res.json();

  return (data.data ?? []).map((offer: Record<string, unknown>) => {
    const itinerary = (offer.itineraries as Record<string, unknown>[])?.[0];
    const segments = (itinerary?.segments as Record<string, unknown>[]) ?? [];
    const firstSeg = segments[0] as Record<string, unknown> ?? {};
    const lastSeg = segments[segments.length - 1] as Record<string, unknown> ?? {};
    const dep = firstSeg.departure as Record<string, unknown> ?? {};
    const arr = lastSeg.arrival as Record<string, unknown> ?? {};
    const price = offer.price as Record<string, unknown> ?? {};
    const fareDetails = (offer.travelerPricings as Record<string, unknown>[])?.[0];
    const cabinClass =
      ((fareDetails as Record<string, unknown>)?.fareDetailsBySegment as Record<string, unknown>[])?.[0]?.cabin ?? "ECONOMY";

    return {
      id: offer.id as string,
      airline: (firstSeg.carrierCode as string) ?? "Unknown",
      airlineCode: (firstSeg.carrierCode as string) ?? "",
      departure: (dep.at as string)?.substring(11, 16) ?? "",
      arrival: (arr.at as string)?.substring(11, 16) ?? "",
      duration: (itinerary?.duration as string)?.replace("PT", "").toLowerCase() ?? "",
      stops: segments.length - 1,
      price: parseFloat(price.grandTotal as string ?? "0"),
      currency: price.currency as string ?? "USD",
      class: String(cabinClass),
      date: (dep.at as string)?.substring(0, 10) ?? params.departureDate,
    };
  });
}

export async function searchFlexibleDates(params: {
  origin: string;
  destination: string;
  month: string;
}): Promise<{ date: string; price: number }[]> {
  const token = await getAccessToken();

  const query = new URLSearchParams({
    origin: params.origin,
    destination: params.destination,
    departureDate: params.month,
  });

  const res = await fetch(
    `${AMADEUS_API_BASE}/shopping/flight-dates?${query}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) return [];
  const data = await res.json();

  return (data.data ?? []).map((d: Record<string, unknown>) => ({
    date: d.departureDate as string,
    price: parseFloat((d.price as Record<string, unknown>)?.total as string ?? "0"),
  }));
}
