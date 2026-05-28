"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { demoTrips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { ItineraryMap } from "@/components/maps/ItineraryMap";
import {
  Sparkles,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Clock,
  ChevronDown,
  ChevronUp,
  Utensils,
  Bed,
  Camera,
  Car,
  Star,
  Lightbulb,
  Download,
  Share2,
  Map,
  CheckCircle2,
  Save,
} from "lucide-react";

const travelStyles = ["Adventure", "Relaxation", "Cultural", "Foodie", "Luxury", "Budget", "Family", "Romantic", "Solo"];
const interests = ["History", "Art", "Nature", "Nightlife", "Shopping", "Sports", "Wellness", "Photography", "Local Food", "Festivals"];

const activityIcons: Record<string, React.ReactNode> = {
  accommodation: <Bed className="w-4 h-4" />,
  food: <Utensils className="w-4 h-4" />,
  attraction: <Camera className="w-4 h-4" />,
  transportation: <Car className="w-4 h-4" />,
  experience: <Star className="w-4 h-4" />,
  shopping: <Star className="w-4 h-4" />,
};

const activityColors: Record<string, string> = {
  accommodation: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  food: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  attraction: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  transportation: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
  experience: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  shopping: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
};

// Destination coordinate lookup for demo map pins
const DEST_COORDS: Record<string, { lat: number; lng: number }> = {
  tokyo: { lat: 35.6762, lng: 139.6503 },
  kyoto: { lat: 35.0116, lng: 135.7681 },
  osaka: { lat: 34.6937, lng: 135.5023 },
  paris: { lat: 48.8566, lng: 2.3522 },
  bali: { lat: -8.3405, lng: 115.0920 },
  dubai: { lat: 25.2048, lng: 55.2708 },
  barcelona: { lat: 41.3851, lng: 2.1734 },
  default: { lat: 35.6762, lng: 139.6503 },
};

function guessCoords(destination: string) {
  const key = destination.toLowerCase().split(/[,\s]/)[0];
  return DEST_COORDS[key] ?? DEST_COORDS.default;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function buildMapActivities(days: any[]) {
  if (!days?.length) return [];
  const baseCoords = guessCoords(days[0]?.activities?.[0]?.title ?? "");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return days.flatMap((day: any) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (day.activities ?? []).map((a: any, idx: number) => ({
      id: `${day.day}-${idx}`,
      title: a.title,
      type: a.type,
      icon: a.icon ?? "📍",
      lat: baseCoords.lat + (Math.random() - 0.5) * 0.05,
      lng: baseCoords.lng + (Math.random() - 0.5) * 0.05,
      day: day.day,
      time: a.time,
      cost: a.cost ?? 0,
    }))
  );
}

export default function PlannerPage() {
  const [step, setStep] = useState<"form" | "result">("form");
  const [loading, setLoading] = useState(false);
  const [mapView, setMapView] = useState(false);
  const [expandedDays, setExpandedDays] = useState<number[]>([1]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [generatedTrip, setGeneratedTrip] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    destination: "",
    duration: "7",
    budget: "2500",
    travelers: "2",
    style: [] as string[],
    interests: [] as string[],
    foodPref: "",
    hotelPref: "",
  });

  const trip = generatedTrip ?? demoTrips[0];

  const toggleExpand = (day: number) => {
    setExpandedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleTag = (field: "style" | "interests", val: string) => {
    setForm((f) => ({
      ...f,
      [field]: f[field].includes(val)
        ? f[field].filter((v) => v !== val)
        : [...f[field], val],
    }));
  };

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const { itinerary } = await res.json();
        setGeneratedTrip(itinerary);
        setExpandedDays([1]);
      } else {
        // Fallback to demo if OpenAI not configured
        setGeneratedTrip(null);
      }
    } catch {
      setGeneratedTrip(null);
    } finally {
      setLoading(false);
      setStep("result");
    }
  };

  const handleSaveTrip = async () => {
    setSaving(true);
    try {
      await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: trip.title,
          destination: trip.destination ?? form.destination,
          duration: trip.duration ?? Number(form.duration),
          budget: trip.budget ?? Number(form.budget),
          travelers: Number(form.travelers),
          style: form.style[0] ?? "budget",
          itinerary: trip.days,
          budgetBreakdown: trip.budgetBreakdown,
        }),
      });
    } finally {
      setSaving(false);
    }
  };

  const totalBudget = Object.values(trip.budgetBreakdown ?? {}).reduce((a: number, b) => a + (b as number), 0);
  const mapActivities = buildMapActivities(trip.days ?? []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-[var(--primary)]" />
          AI Trip Planner
        </h1>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          Tell us about your dream trip — AI builds a personalized day-by-day itinerary
        </p>
      </div>

      {step === "form" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[var(--primary)]" />
                  Trip Basics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Destination</label>
                    <Input
                      placeholder="e.g. Tokyo, Japan"
                      value={form.destination}
                      onChange={(e) => setForm((f) => ({ ...f, destination: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Duration (days)</label>
                    <Input
                      type="number"
                      placeholder="7"
                      value={form.duration}
                      onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Total Budget (USD)</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                      <Input
                        className="pl-8"
                        placeholder="2500"
                        value={form.budget}
                        onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Group Size</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                      <Input
                        className="pl-8"
                        type="number"
                        placeholder="2"
                        value={form.travelers}
                        onChange={(e) => setForm((f) => ({ ...f, travelers: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Star className="w-4 h-4 text-[var(--primary)]" />
                  Travel Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {travelStyles.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleTag("style", s)}
                      className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-all ${
                        form.style.includes(s)
                          ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                          : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Camera className="w-4 h-4 text-[var(--primary)]" />
                  Interests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {interests.map((i) => (
                    <button
                      key={i}
                      onClick={() => toggleTag("interests", i)}
                      className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-all ${
                        form.interests.includes(i)
                          ? "bg-[var(--secondary)] text-white border-[var(--secondary)]"
                          : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--secondary)] hover:text-[var(--secondary)]"
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Food Preferences</label>
                    <Input
                      placeholder="e.g. No spicy, vegetarian..."
                      value={form.foodPref}
                      onChange={(e) => setForm((f) => ({ ...f, foodPref: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Hotel Preference</label>
                    <Input
                      placeholder="e.g. Boutique, 4-star hotel..."
                      value={form.hotelPref}
                      onChange={(e) => setForm((f) => ({ ...f, hotelPref: e.target.value }))}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={handleGenerate}
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Building your itinerary...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate AI Itinerary
                </>
              )}
            </Button>
          </div>

          {/* Sidebar tips */}
          <div className="space-y-4">
            <Card className="gradient-card border-[var(--primary)]/20">
              <CardContent className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="w-4 h-4 text-[var(--secondary)]" />
                  <span className="font-semibold text-sm">AI Tips</span>
                </div>
                <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    Be specific about your budget — AI will optimize every dollar
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    Add interests to get hyper-personalized recommendations
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    You can chat with AI to adjust the itinerary after generation
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-5">
                <p className="text-sm font-semibold mb-3">Popular Trips Right Now</p>
                <ul className="space-y-3">
                  {demoTrips.slice(0, 4).map((t) => (
                    <li key={t.id} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                        <img src={t.image} alt={t.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium group-hover:text-[var(--primary)] transition-colors">{t.title}</p>
                        <p className="text-xs text-[var(--muted-foreground)]">{formatCurrency(t.budget)} · {t.duration}d</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {step === "result" && (
        <div className="space-y-6">
          {/* Trip header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">{trip.title}</h2>
              <p className="text-[var(--muted-foreground)] text-sm">{trip.destination} · {trip.duration} days · {trip.travelers} travelers</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveTrip}
                disabled={saving}
              >
                {saving ? (
                  <div className="w-3.5 h-3.5 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {saving ? "Saving..." : "Save Trip"}
              </Button>
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4" /> Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4" /> Export PDF
              </Button>
              <Button size="sm" onClick={() => setStep("form")}>
                <Sparkles className="w-4 h-4" /> Regenerate
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Itinerary timeline */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex gap-2 mb-2">
                <Button
                  variant={!mapView ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMapView(false)}
                >
                  Timeline
                </Button>
                <Button
                  variant={mapView ? "default" : "outline"}
                  size="sm"
                  onClick={() => setMapView(true)}
                >
                  <Map className="w-3.5 h-3.5" /> Map View
                </Button>
              </div>

              {mapView && (
                <ItineraryMap
                  activities={mapActivities}
                  center={guessCoords(trip.destination ?? form.destination)}
                />
              )}

              {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
              {(trip.days ?? []).map((day: any) => (
                <Card key={day.day} className="overflow-hidden">
                  <button
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-[var(--muted)]/50 transition-colors"
                    onClick={() => toggleExpand(day.day)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[var(--primary)] text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {day.day}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{day.title}</p>
                        <p className="text-xs text-[var(--muted-foreground)]">{day.date} · {day.activities.length} activities</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-[var(--muted-foreground)]">
                        {formatCurrency((day.activities ?? []).reduce((s: number, a: { cost: number }) => s + (a.cost ?? 0), 0))}
                      </span>
                      {expandedDays.includes(day.day) ? (
                        <ChevronUp className="w-4 h-4 text-[var(--muted-foreground)]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[var(--muted-foreground)]" />
                      )}
                    </div>
                  </button>

                  {expandedDays.includes(day.day) && (
                    <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      {(day.activities ?? []).map((activity: any, idx: number) => (
                        <div key={idx} className="flex items-start gap-4 p-4">
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-xs font-mono text-[var(--muted-foreground)] w-12 text-center">{activity.time}</span>
                            <div className="w-px flex-1 bg-[var(--border)] min-h-[24px]" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="text-base">{activity.icon}</span>
                                  <span className="font-medium text-sm">{activity.title}</span>
                                </div>
                                <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full mt-1 ${activityColors[activity.type]}`}>
                                  {activityIcons[activity.type]}
                                  {activity.type}
                                </span>
                              </div>
                              <span className="text-sm font-semibold text-[var(--muted-foreground)] shrink-0">
                                {activity.cost > 0 ? formatCurrency(activity.cost) : "Free"}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              ))}

              {/* Placeholder days for full trip */}
              {Array.from({ length: Math.max(0, trip.duration - trip.days.length) }, (_, i) => (
                <Card key={`placeholder-${i}`} className="opacity-50">
                  <div className="flex items-center gap-3 p-4">
                    <div className="w-8 h-8 rounded-full bg-[var(--muted)] flex items-center justify-center text-sm font-bold shrink-0 text-[var(--muted-foreground)]">
                      {trip.days.length + i + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[var(--muted-foreground)]">Day {trip.days.length + i + 1}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">Upgrade to Pro to unlock full itinerary</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Budget sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-[var(--primary)]" />
                    Budget Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {Object.entries(trip.budgetBreakdown ?? {}).map(([cat, amount]) => {
                    const amt = amount as number;
                    return (
                    <div key={cat} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
                        <span className="text-sm capitalize">{cat}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-20 h-1.5 rounded-full bg-[var(--muted)]">
                          <div
                            className="h-full rounded-full bg-[var(--primary)]"
                            style={{ width: `${totalBudget > 0 ? (amt / totalBudget) * 100 : 0}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium w-14 text-right">{formatCurrency(amt)}</span>
                      </div>
                    </div>
                    );
                  })}
                  <div className="border-t border-[var(--border)] pt-3 flex items-center justify-between font-semibold">
                    <span>Total</span>
                    <span className="text-[var(--primary)]">{formatCurrency(totalBudget)}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="gradient-card border-amber-200 dark:border-amber-800/30">
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4 text-[var(--secondary)]" />
                    <span className="font-semibold text-sm">AI Money Tips</span>
                  </div>
                  <ul className="space-y-2.5">
                    {(trip.aiTips ?? []).map((tip: string, i: number) => (
                      <li key={i} className="text-xs text-[var(--muted-foreground)] flex items-start gap-2">
                        <span className="w-5 h-5 rounded-full bg-[var(--secondary)]/20 text-[var(--secondary)] flex items-center justify-center text-xs font-bold shrink-0">
                          {i + 1}
                        </span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5 text-center">
                  <Sparkles className="w-8 h-8 text-[var(--primary)] mx-auto mb-2" />
                  <p className="font-semibold mb-1">Want the full trip?</p>
                  <p className="text-xs text-[var(--muted-foreground)] mb-3">Unlock all {trip.duration} days, restaurant reservations, and local tips with Pro.</p>
                  <Button size="sm" className="w-full">Upgrade to Pro</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
