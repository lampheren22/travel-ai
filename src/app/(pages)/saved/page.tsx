"use client";
import { useState } from "react";
import Image from "next/image";
import { demoTrips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bookmark,
  Calendar,
  Users,
  DollarSign,
  Share2,
  Download,
  Trash2,
  Plus,
  Clock,
  MapPin,
  Edit3,
  CheckCircle2,
} from "lucide-react";

const statusColors = {
  upcoming: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  planning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  saved: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
};

const styleColors = {
  budget: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  luxury: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  family: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
};

export default function SavedPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "upcoming" | "planning" | "saved">("all");
  const [trips] = useState(demoTrips);

  const filtered = trips.filter((t) => activeFilter === "all" || t.status === activeFilter);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Bookmark className="w-6 h-6 text-[var(--primary)]" />
            Saved Trips
          </h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">
            {trips.length} trips saved • Manage, share, and export your travel plans
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4" /> New Trip
        </Button>
      </div>

      {/* Status filters */}
      <div className="flex gap-2">
        {(["all", "upcoming", "planning", "saved"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all capitalize ${
              activeFilter === f
                ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)]"
            }`}
          >
            {f} {f !== "all" && `(${trips.filter((t) => t.status === f).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Bookmark className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
          <h3 className="font-semibold mb-2">No trips here yet</h3>
          <p className="text-sm text-[var(--muted-foreground)] mb-4">Plan a trip using the AI planner and save it here.</p>
          <Button>Plan a Trip</Button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((trip) => (
            <Card key={trip.id} className="overflow-hidden group hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                  <div className="relative w-full sm:w-56 h-48 sm:h-auto shrink-0">
                    <Image
                      src={trip.image}
                      alt={trip.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 sm:bg-gradient-to-b" />
                  </div>
                  <div className="flex-1 p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-lg">{trip.title}</h3>
                          <Badge className={statusColors[trip.status as keyof typeof statusColors]}>
                            {trip.status}
                          </Badge>
                          <Badge className={styleColors[trip.style as keyof typeof styleColors]}>
                            {trip.style}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-[var(--muted-foreground)]">
                          <MapPin className="w-3.5 h-3.5" />
                          {trip.destination}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit3 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Share2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-[var(--muted-foreground)]" />
                        <div>
                          <p className="font-medium">{trip.duration} days</p>
                          <p className="text-xs text-[var(--muted-foreground)]">{trip.startDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-[var(--muted-foreground)]" />
                        <div>
                          <p className="font-medium">{trip.travelers} travelers</p>
                          <p className="text-xs text-[var(--muted-foreground)]">group</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="w-4 h-4 text-[var(--muted-foreground)]" />
                        <div>
                          <p className="font-medium">{formatCurrency(trip.budget)}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">budget</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-[var(--muted-foreground)]" />
                        <div>
                          <p className="font-medium">{formatCurrency(trip.spent)}</p>
                          <p className="text-xs text-[var(--muted-foreground)]">spent</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)]">
                        <span>Budget used</span>
                        <span>{Math.round((trip.spent / trip.budget) * 100)}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[var(--muted)]">
                        <div
                          className="h-full rounded-full bg-[var(--primary)] transition-all"
                          style={{ width: `${Math.min(100, (trip.spent / trip.budget) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {trip.aiTips && trip.aiTips.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[var(--border)]">
                        <p className="text-xs font-medium text-[var(--muted-foreground)] mb-1.5 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                          Top AI Tip
                        </p>
                        <p className="text-xs text-[var(--muted-foreground)]">{trip.aiTips[0]}</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Collaboration CTA */}
      <Card className="gradient-hero text-white">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-lg mb-1">Plan Together</h3>
            <p className="text-white/80 text-sm">Invite friends to collaborate on trip planning. Vote on activities, split budgets, share ideas.</p>
          </div>
          <Button className="bg-white text-[var(--primary)] hover:bg-white/90 shrink-0">
            <Users className="w-4 h-4 mr-2" />
            Invite Friends
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
