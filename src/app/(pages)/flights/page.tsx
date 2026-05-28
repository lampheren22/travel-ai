"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { flights } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import {
  Plane,
  ArrowRight,
  ArrowLeftRight,
  Sparkles,
  Clock,
  TrendingDown,
  Filter,
  Star,
  Zap,
  Calendar,
  Users,
} from "lucide-react";

const priceCalendar = [
  { date: "Mar 10", price: 1180, level: "high" },
  { date: "Mar 11", price: 980, level: "mid" },
  { date: "Mar 12", price: 920, level: "mid" },
  { date: "Mar 13", price: 810, level: "good" },
  { date: "Mar 14", price: 782, level: "best" },
  { date: "Mar 15", price: 790, level: "best" },
  { date: "Mar 16", price: 855, level: "good" },
  { date: "Mar 17", price: 940, level: "mid" },
  { date: "Mar 18", price: 1050, level: "high" },
  { date: "Mar 19", price: 1200, level: "high" },
  { date: "Mar 20", price: 850, level: "good" },
  { date: "Mar 21", price: 795, level: "best" },
];

const priceColors = {
  best: "bg-green-500",
  good: "bg-emerald-400",
  mid: "bg-amber-400",
  high: "bg-red-400",
};

export default function FlightsPage() {
  const [searchDone, setSearchDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [from, setFrom] = useState("JFK");
  const [to, setTo] = useState("NRT");
  const [fromDisplay, setFromDisplay] = useState("New York (JFK)");
  const [toDisplay, setToDisplay] = useState("Tokyo (NRT)");
  const [departDate, setDepartDate] = useState("2025-03-15");
  const [adults, setAdults] = useState("2");
  const [sortBy, setSortBy] = useState<"price" | "duration">("price");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [results, setResults] = useState<any[]>([]);
  const [fromCache, setFromCache] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/flights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          origin: from.toUpperCase().trim(),
          destination: to.toUpperCase().trim(),
          departureDate: departDate,
          adults: Number(adults),
        }),
      });
      const data = await res.json();
      setResults(data.flights ?? []);
      setFromCache(data.fromCache ?? false);
    } catch {
      setResults(flights);
      setFromCache(true);
    } finally {
      setLoading(false);
      setSearchDone(true);
    }
  };

  const sorted = [...(results.length > 0 ? results : flights)].sort((a, b) =>
    sortBy === "price" ? a.price - b.price : 0
  );

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Plane className="w-6 h-6 text-[var(--primary)]" />
          Flight Finder
        </h1>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          AI-powered flight comparison. Find the cheapest dates automatically.
        </p>
      </div>

      {/* Search form */}
      <Card>
        <CardContent className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">From (IATA code)</label>
              <div className="relative">
                <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                <Input
                  className="pl-9"
                  value={fromDisplay}
                  onChange={(e) => {
                    setFromDisplay(e.target.value);
                    const match = e.target.value.match(/\(([A-Z]{3})\)/);
                    setFrom(match ? match[1] : e.target.value.toUpperCase().slice(0, 3));
                  }}
                  placeholder="New York (JFK)"
                />
              </div>
            </div>
            <div className="flex items-end justify-center">
              <button
                onClick={() => {
                  const td = fromDisplay; setFromDisplay(toDisplay); setToDisplay(td);
                  const tc = from; setFrom(to); setTo(tc);
                }}
                className="p-2 rounded-full border border-[var(--border)] hover:bg-[var(--muted)] transition-colors"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">To (IATA code)</label>
              <div className="relative">
                <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)] rotate-90" />
                <Input
                  className="pl-9"
                  value={toDisplay}
                  onChange={(e) => {
                    setToDisplay(e.target.value);
                    const match = e.target.value.match(/\(([A-Z]{3})\)/);
                    setTo(match ? match[1] : e.target.value.toUpperCase().slice(0, 3));
                  }}
                  placeholder="Tokyo (NRT)"
                />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Depart</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                <Input
                  className="pl-9"
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Return</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                <Input className="pl-9" type="date" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Travelers</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                <Input
                  className="pl-9"
                  type="number"
                  min="1"
                  max="9"
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                />
              </div>
            </div>
          </div>
          {fromCache && searchDone && (
            <p className="text-xs text-amber-600 mb-3 flex items-center gap-1">
              ⚠ Showing demo data — add Amadeus API keys to get live flight prices
            </p>
          )}
          <Button onClick={handleSearch} disabled={loading} size="lg" className="w-full md:w-auto">
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" /> Search Flights
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {searchDone && (
        <>
          {/* AI Price Insight */}
          <Card className="border-green-200 dark:border-green-800/30 bg-green-50 dark:bg-green-900/10">
            <CardContent className="p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm text-green-800 dark:text-green-400">AI Insight: Best time to fly</p>
                <p className="text-sm text-green-700 dark:text-green-500">
                  Fly on <strong>Tuesday March 14</strong> instead of Friday and save <strong>$398</strong> per person.
                  Prices drop ~34% on Tue/Wed vs. weekends for this route.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Price Calendar */}
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-[var(--primary)]" />
                  Price Calendar
                </h3>
                <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500" />Best</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400" />Average</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" />Expensive</span>
                </div>
              </div>
              <div className="grid grid-cols-6 md:grid-cols-12 gap-2">
                {priceCalendar.map((d) => (
                  <button
                    key={d.date}
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl border transition-all hover:scale-105 ${
                      d.level === "best"
                        ? "border-green-300 bg-green-50 dark:bg-green-900/20"
                        : d.level === "good"
                        ? "border-emerald-200 bg-emerald-50 dark:bg-emerald-900/10"
                        : "border-[var(--border)] bg-[var(--card)]"
                    }`}
                  >
                    <span className="text-xs text-[var(--muted-foreground)]">{d.date}</span>
                    <span className={`w-2 h-2 rounded-full ${priceColors[d.level as keyof typeof priceColors]}`} />
                    <span className="text-xs font-semibold">${d.price}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Flight results */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium">{sorted.length} flights found</p>
              <div className="flex items-center gap-2">
                <Button
                  variant={sortBy === "price" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("price")}
                >
                  Cheapest
                </Button>
                <Button
                  variant={sortBy === "duration" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSortBy("duration")}
                >
                  Fastest
                </Button>
                <Button variant="outline" size="sm">
                  <Filter className="w-3.5 h-3.5" /> Filter
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {sorted.map((flight) => (
                <Card
                  key={flight.id}
                  className={`relative overflow-hidden ${flight.aiRecommended ? "border-[var(--primary)] shadow-sm" : ""}`}
                >
                  {flight.aiRecommended && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 gradient-ocean" />
                  )}
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 rounded-xl bg-[var(--muted)] flex items-center justify-center text-lg">
                          ✈
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{flight.airline}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">{flight.class}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-center">
                          <p className="font-bold text-lg">{flight.departure}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">{flight.from.split(" ")[0]}</p>
                        </div>
                        <div className="flex flex-col items-center flex-1">
                          <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)] mb-1">
                            <Clock className="w-3 h-3" />
                            {flight.duration}
                          </div>
                          <div className="flex items-center gap-1 w-full">
                            <div className="flex-1 h-px bg-[var(--border)]" />
                            <ArrowRight className="w-3 h-3 text-[var(--muted-foreground)]" />
                            <div className="flex-1 h-px bg-[var(--border)]" />
                          </div>
                          <p className="text-xs text-[var(--muted-foreground)] mt-1">
                            {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop · ${flight.stopCity}`}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className="font-bold text-lg">{flight.arrival}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">{flight.to.split(" ")[0]}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between md:flex-col md:items-end gap-2">
                        <div className="text-right">
                          <p className="text-xs text-[var(--muted-foreground)] line-through">{formatCurrency(flight.originalPrice)}</p>
                          <p className="text-xl font-bold text-[var(--primary)]">{formatCurrency(flight.price)}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">per person</p>
                        </div>
                        <Button size="sm">Select</Button>
                      </div>
                    </div>

                    {(flight.aiRecommended || flight.savings) && (
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--border)]">
                        {flight.aiRecommended && (
                          <Badge variant="default" className="text-xs">
                            <Star className="w-3 h-3 mr-1" />
                            AI Recommended
                          </Badge>
                        )}
                        {flight.savings && (
                          <Badge variant="success" className="text-xs">
                            <Zap className="w-3 h-3 mr-1" />
                            {flight.savings}
                          </Badge>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
