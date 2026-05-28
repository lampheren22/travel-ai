"use client";
import { useState } from "react";
import Image from "next/image";
import { destinations, hiddenGems } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Compass,
  Search,
  Star,
  MapPin,
  DollarSign,
  Calendar,
  Shield,
  Sparkles,
  TrendingUp,
  Heart,
  ArrowRight,
  Gem,
} from "lucide-react";

const continents = ["All", "Asia", "Europe", "Middle East", "North America"];
const categories = ["All", "Adventure", "Foodie", "Spiritual", "Wellness"];

export default function ExplorePage() {
  const [activeContinent, setActiveContinent] = useState("All");
  const [activeGemCat, setActiveGemCat] = useState("All");
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState<"destinations" | "gems">("destinations");

  const filtered = destinations.filter((d) => {
    const matchCont = activeContinent === "All" || d.continent === activeContinent;
    const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.country.toLowerCase().includes(search.toLowerCase());
    return matchCont && matchSearch;
  });

  const filteredGems = hiddenGems.filter((g) => {
    return activeGemCat === "All" || g.category.toLowerCase() === activeGemCat.toLowerCase();
  });

  const toggleLike = (id: string) => {
    setLiked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Compass className="w-6 h-6 text-[var(--primary)]" />
            Explore Destinations
          </h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">
            Discover 195+ destinations with AI-powered travel scores
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
          <Input
            className="pl-9"
            placeholder="Search destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <Button
          variant={activeTab === "destinations" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("destinations")}
        >
          <Compass className="w-3.5 h-3.5" />
          Destinations
        </Button>
        <Button
          variant={activeTab === "gems" ? "default" : "outline"}
          size="sm"
          onClick={() => setActiveTab("gems")}
        >
          <Gem className="w-3.5 h-3.5" />
          Hidden Gems
        </Button>
      </div>

      {activeTab === "destinations" && (
        <>
          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            {continents.map((c) => (
              <button
                key={c}
                onClick={() => setActiveContinent(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  activeContinent === c
                    ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                    : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* AI Recommendation Banner */}
          <Card className="gradient-hero text-white overflow-hidden">
            <CardContent className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold">AI Recommendation for You</p>
                  <p className="text-white/80 text-sm">Based on your interest in Japan, you may love <strong>South Korea</strong> or <strong>Taiwan</strong></p>
                </div>
              </div>
              <Button className="bg-white text-[var(--primary)] hover:bg-white/90 shrink-0 text-sm">
                Explore <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-5">
            {filtered.map((dest) => (
              <Card key={dest.id} className="group overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleLike(dest.id); }}
                    className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      liked.has(dest.id)
                        ? "bg-red-500 text-white"
                        : "bg-black/30 text-white hover:bg-black/50"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${liked.has(dest.id) ? "fill-white" : ""}`} />
                  </button>
                  {dest.trending && (
                    <Badge className="absolute top-3 left-3 bg-[var(--secondary)]/90 text-white border-0 text-xs">
                      <TrendingUp className="w-3 h-3 mr-1" /> Trending
                    </Badge>
                  )}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-bold text-lg leading-tight">{dest.name}</p>
                        <p className="text-white/70 text-xs">{dest.country}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-black/40 rounded-full px-2 py-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-xs font-semibold">{dest.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1 flex-wrap">
                      {dest.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[var(--primary)]" />
                      <span className="text-xs font-bold text-[var(--primary)]">{dest.aiScore}</span>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)] line-clamp-2 mb-3">{dest.description}</p>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
                      <DollarSign className="w-3 h-3" />
                      <span>from {formatCurrency(dest.estimatedCost.budget)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
                      <Calendar className="w-3 h-3" />
                      <span>{dest.bestMonths.slice(0, 2).join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-1 text-[var(--muted-foreground)]">
                      <Shield className="w-3 h-3" />
                      <span>{dest.safetyScore}/10</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[var(--border)]">
                    <p className="text-xs text-[var(--muted-foreground)] mb-1.5 font-medium">Highlights</p>
                    <div className="flex flex-wrap gap-1">
                      {dest.highlights.slice(0, 3).map((h) => (
                        <span key={h} className="text-xs text-[var(--primary)] bg-[var(--accent)] px-2 py-0.5 rounded-full">{h}</span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {activeTab === "gems" && (
        <>
          <div className="flex items-center gap-2 p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 border border-purple-100 dark:border-purple-800/30">
            <Gem className="w-5 h-5 text-purple-600" />
            <div>
              <p className="font-semibold text-sm text-purple-900 dark:text-purple-300">Hidden Gems Engine</p>
              <p className="text-xs text-purple-700 dark:text-purple-400">
                AI-curated underrated destinations. Less crowds, more authentic experiences, better value.
              </p>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveGemCat(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  activeGemCat === c
                    ? "bg-purple-600 text-white border-purple-600"
                    : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-purple-400"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGems.map((gem) => (
              <Card key={gem.id} className="group overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={gem.image}
                    alt={gem.destination}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-purple-600/90 text-white border-0 text-xs capitalize">
                      <Gem className="w-3 h-3 mr-1" /> {gem.category}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3">
                    <div className="flex items-center gap-1 bg-black/40 rounded-full px-2 py-1">
                      <Sparkles className="w-3 h-3 text-yellow-400" />
                      <span className="text-white text-xs font-bold">{gem.aiScore}</span>
                    </div>
                  </div>
                  <p className="absolute bottom-3 left-3 text-white font-bold text-lg">{gem.destination}</p>
                </div>
                <CardContent className="p-4">
                  <p className="text-sm text-[var(--muted-foreground)] mb-3 line-clamp-2">{gem.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm font-medium text-[var(--primary)]">
                      <DollarSign className="w-4 h-4" />
                      From {formatCurrency(gem.avgCost)}
                    </div>
                    <div className="flex gap-1 flex-wrap">
                      {gem.bestFor.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs capitalize">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
