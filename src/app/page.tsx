"use client";
import Link from "next/link";
import Image from "next/image";
import { destinations, demoTrips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  Plane,
  TrendingUp,
  Star,
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  DollarSign,
  Zap,
  Map,
  MessageSquare,
} from "lucide-react";

const stats = [
  { label: "Trips Planned", value: "2.4M+", icon: Map },
  { label: "Destinations", value: "195+", icon: MapPin },
  { label: "Avg. Savings", value: "$580", icon: DollarSign },
  { label: "AI Accuracy", value: "97%", icon: Zap },
];

export default function HomePage() {
  const trendingDests = destinations.filter((d) => d.trending).slice(0, 4);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl gradient-hero p-8 md:p-12 text-white">
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-4 bg-white/20 text-white border-0 backdrop-blur-sm">
            <Sparkles className="w-3 h-3 mr-1" />
            AI-Powered Travel Planning
          </Badge>
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Your next adventure,<br />
            <span className="text-[#f5c84a]">planned by AI.</span>
          </h1>
          <p className="text-white/80 text-base md:text-lg mb-8 max-w-xl">
            Tell us your dream destination and budget — our AI builds the perfect itinerary,
            finds cheapest flights, and uncovers hidden gems in seconds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/planner">
              <Button size="lg" className="bg-white text-[var(--primary)] hover:bg-white/90 font-semibold shadow-lg">
                <Sparkles className="w-4 h-4" />
                Plan My Trip
              </Button>
            </Link>
            <Link href="/explore">
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
                <Map className="w-4 h-4" />
                Explore Destinations
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-full opacity-20 pointer-events-none select-none">
          <div className="absolute top-8 right-12 w-24 h-24 rounded-full bg-white/30 float" />
          <div className="absolute top-32 right-32 w-16 h-16 rounded-full bg-white/20 float" style={{ animationDelay: "1s" }} />
          <div className="absolute bottom-8 right-8 w-32 h-32 rounded-full bg-white/20 float" style={{ animationDelay: "2s" }} />
        </div>
      </div>

      {/* Quick Plan Widget */}
      <Card className="border-2 border-[var(--border)]">
        <CardContent className="p-6">
          <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[var(--primary)]" />
            Quick Plan
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Destination</label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                <MapPin className="w-4 h-4 text-[var(--muted-foreground)]" />
                <input className="flex-1 text-sm bg-transparent outline-none placeholder:text-[var(--muted-foreground)]" placeholder="Where to?" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Duration</label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                <Calendar className="w-4 h-4 text-[var(--muted-foreground)]" />
                <input className="flex-1 text-sm bg-transparent outline-none placeholder:text-[var(--muted-foreground)]" placeholder="7 days" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Budget</label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                <DollarSign className="w-4 h-4 text-[var(--muted-foreground)]" />
                <input className="flex-1 text-sm bg-transparent outline-none placeholder:text-[var(--muted-foreground)]" placeholder="$2,500" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Travelers</label>
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[var(--border)] bg-[var(--background)]">
                <Users className="w-4 h-4 text-[var(--muted-foreground)]" />
                <input className="flex-1 text-sm bg-transparent outline-none placeholder:text-[var(--muted-foreground)]" placeholder="2" />
              </div>
            </div>
          </div>
          <Link href="/planner">
            <Button className="w-full md:w-auto" size="lg">
              <Sparkles className="w-4 h-4" />
              Generate AI Itinerary
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="gradient-card">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[var(--primary)]" />
                </div>
                <div>
                  <p className="text-xl font-bold text-[var(--foreground)]">{stat.value}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Trending Destinations */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[var(--secondary)]" />
            Trending Destinations
          </h2>
          <Link href="/explore">
            <Button variant="ghost" size="sm">
              See all <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingDests.map((dest) => (
            <Link key={dest.id} href={`/explore`}>
              <div className="destination-card group relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/5] bg-[var(--muted)]">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-semibold">{dest.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-white/70 text-xs">from {formatCurrency(dest.estimatedCost.budget)}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-[#f5a623] fill-[#f5a623]" />
                      <span className="text-white/90 text-xs">{dest.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="destination-overlay absolute inset-0 bg-[var(--primary)]/20 opacity-0 transition-opacity duration-300" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent / Demo Trips */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Plane className="w-5 h-5 text-[var(--primary)]" />
            Demo Trips
          </h2>
          <Link href="/saved">
            <Button variant="ghost" size="sm">
              View all <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {demoTrips.slice(0, 3).map((trip) => (
            <Link key={trip.id} href="/saved">
              <Card className="group cursor-pointer hover:shadow-md transition-shadow duration-200">
                <div className="relative h-40 overflow-hidden rounded-t-2xl">
                  <Image
                    src={trip.image}
                    alt={trip.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <Badge
                    className={`absolute top-3 right-3 capitalize ${
                      trip.style === "luxury"
                        ? "bg-amber-500/90 text-white border-0"
                        : trip.style === "family"
                        ? "bg-green-500/90 text-white border-0"
                        : "bg-blue-500/90 text-white border-0"
                    }`}
                  >
                    {trip.style}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-[var(--foreground)] mb-1">{trip.title}</h3>
                  <p className="text-sm text-[var(--muted-foreground)] mb-3">{trip.destination}</p>
                  <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {trip.duration} days
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {trip.travelers}
                    </span>
                    <span className="flex items-center gap-1 font-medium text-[var(--primary)]">
                      <DollarSign className="w-3.5 h-3.5" />
                      {formatCurrency(trip.budget)}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section>
        <h2 className="text-xl font-bold mb-4">Everything you need to travel smarter</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              href: "/assistant",
              icon: MessageSquare,
              color: "text-blue-500",
              bg: "bg-blue-50 dark:bg-blue-900/20",
              title: "AI Travel Assistant",
              desc: "Chat with your personal travel AI to adjust itineraries, get recommendations, and answer any travel question instantly.",
            },
            {
              href: "/flights",
              icon: Plane,
              color: "text-emerald-500",
              bg: "bg-emerald-50 dark:bg-emerald-900/20",
              title: "Cheap Flight Finder",
              desc: "AI scans millions of routes to find the cheapest fares. Get tips like \"Fly Tuesday instead and save $320.\"",
            },
            {
              href: "/budget",
              icon: DollarSign,
              color: "text-amber-500",
              bg: "bg-amber-50 dark:bg-amber-900/20",
              title: "Budget Optimizer",
              desc: "Set your budget and AI automatically allocates funds across flights, hotels, food, activities, and more.",
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <Link key={feat.href} href={feat.href}>
                <Card className="h-full cursor-pointer hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-2xl ${feat.bg} flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${feat.color}`} />
                    </div>
                    <h3 className="font-semibold mb-2">{feat.title}</h3>
                    <p className="text-sm text-[var(--muted-foreground)] line-clamp-3">{feat.desc}</p>
                    <div className="flex items-center gap-1 text-[var(--primary)] text-sm font-medium mt-4">
                      Explore <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
