"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { demoTrips } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import {
  DollarSign,
  Plane,
  Bed,
  Utensils,
  Car,
  Camera,
  ShoppingBag,
  TrendingDown,
  Sparkles,
  ArrowRight,
  Lightbulb,
} from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  flights: <Plane className="w-4 h-4" />,
  accommodation: <Bed className="w-4 h-4" />,
  food: <Utensils className="w-4 h-4" />,
  transportation: <Car className="w-4 h-4" />,
  activities: <Camera className="w-4 h-4" />,
  shopping: <ShoppingBag className="w-4 h-4" />,
};

const categoryColors = [
  "bg-blue-500",
  "bg-purple-500",
  "bg-orange-500",
  "bg-gray-500",
  "bg-pink-500",
  "bg-emerald-500",
];

export default function BudgetPage() {
  const trip = demoTrips[0];
  const [totalBudget, setTotalBudget] = useState(2500);
  const [selectedTrip, setSelectedTrip] = useState<string>("japan-budget");

  const breakdown = trip.budgetBreakdown;
  const totalSpent = Object.values(breakdown).reduce((a, b) => a + b, 0);
  const remaining = totalBudget - totalSpent;
  const savingsRate = Math.round(((totalBudget - totalSpent) / totalBudget) * 100);

  const entries = Object.entries(breakdown);

  const luxuryBreakdown = {
    flights: 1800,
    accommodation: 2400,
    food: 900,
    transportation: 300,
    activities: 600,
    shopping: 400,
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <DollarSign className="w-6 h-6 text-[var(--primary)]" />
          Budget Optimizer
        </h1>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          AI automatically allocates your travel budget for maximum value
        </p>
      </div>

      {/* Budget input */}
      <Card>
        <CardContent className="p-5">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4">
            <div className="flex-1 space-y-1.5">
              <label className="text-sm font-medium">Your Total Budget</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                <Input
                  className="pl-8 text-lg font-semibold h-12"
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(Number(e.target.value) || 0)}
                  type="number"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              {[1000, 2500, 5000, 10000].map((b) => (
                <button
                  key={b}
                  onClick={() => setTotalBudget(b)}
                  className={`px-3 py-2 rounded-xl text-sm border transition-all ${
                    totalBudget === b
                      ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                      : "border-[var(--border)] hover:border-[var(--primary)] text-[var(--muted-foreground)]"
                  }`}
                >
                  {formatCurrency(b)}
                </button>
              ))}
            </div>
            <Button>
              <Sparkles className="w-4 h-4" />
              Optimize
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Overview cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Budget", value: formatCurrency(totalBudget), color: "text-[var(--foreground)]", icon: DollarSign },
          { label: "AI Allocated", value: formatCurrency(totalSpent), color: "text-blue-600", icon: Sparkles },
          { label: "Remaining", value: formatCurrency(remaining), color: remaining >= 0 ? "text-green-600" : "text-red-500", icon: TrendingDown },
          { label: "Savings Rate", value: `${Math.max(0, savingsRate)}%`, color: "text-emerald-600", icon: TrendingDown },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <Icon className="w-4 h-4 text-[var(--muted-foreground)] mb-2" />
                <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Breakdown */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Budget Allocation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {entries.map(([cat, amount], i) => {
                const pct = Math.round((amount / totalBudget) * 100);
                return (
                  <div key={cat} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 rounded-lg ${categoryColors[i]} bg-opacity-20 flex items-center justify-center text-white`}
                          style={{ backgroundColor: `${categoryColors[i].replace("bg-", "")}22` }}
                        >
                          <span className={categoryColors[i].replace("bg-", "text-")}>
                            {categoryIcons[cat]}
                          </span>
                        </div>
                        <span className="text-sm font-medium capitalize">{cat}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-[var(--muted-foreground)]">{pct}%</span>
                        <span className="text-sm font-semibold w-16 text-right">{formatCurrency(amount)}</span>
                      </div>
                    </div>
                    <Progress value={pct} className="h-2" />
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Budget vs. Luxury comparison */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-[var(--primary)]" />
                Budget vs. Luxury Comparison
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {entries.map(([cat, budgetAmount], i) => {
                  const luxAmount = luxuryBreakdown[cat as keyof typeof luxuryBreakdown];
                  return (
                    <div key={cat} className="grid grid-cols-3 gap-3 items-center">
                      <span className="text-sm capitalize flex items-center gap-2">
                        {categoryIcons[cat]} {cat}
                      </span>
                      <div className="text-center">
                        <p className="text-sm font-semibold text-green-600">{formatCurrency(budgetAmount)}</p>
                        <p className="text-xs text-[var(--muted-foreground)]">Budget</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-semibold text-amber-600">{formatCurrency(luxAmount)}</p>
                        <p className="text-xs text-[var(--muted-foreground)]">Luxury</p>
                      </div>
                    </div>
                  );
                })}
                <div className="border-t border-[var(--border)] pt-3 grid grid-cols-3 gap-3 items-center font-semibold">
                  <span className="text-sm">Total</span>
                  <div className="text-center text-green-600">{formatCurrency(totalSpent)}</div>
                  <div className="text-center text-amber-600">
                    {formatCurrency(Object.values(luxuryBreakdown).reduce((a, b) => a + b, 0))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tips sidebar */}
        <div className="space-y-4">
          <Card className="gradient-card border-[var(--primary)]/20">
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-4 h-4 text-[var(--secondary)]" />
                <span className="font-semibold text-sm">AI Savings Opportunities</span>
              </div>
              <div className="space-y-3">
                {[
                  { saving: "$320", tip: "Fly Tuesday instead of Saturday", type: "flights" },
                  { saving: "$180", tip: "Book accommodation 4 weeks in advance", type: "accommodation" },
                  { saving: "$95", tip: "Get JR Pass before departure", type: "transportation" },
                  { saving: "$60", tip: "Use convenience store meals for breakfast", type: "food" },
                ].map((s, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--card)] border border-[var(--border)]">
                    <div className="shrink-0">
                      <span className="text-xs font-bold text-green-600 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                        Save {s.saving}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)]">{s.tip}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <p className="font-semibold text-sm mb-3">Other Trips in Budget</p>
              <div className="space-y-3">
                {demoTrips.slice(1, 4).map((t) => (
                  <div key={t.id} className="flex items-center gap-3">
                    <img src={t.image} alt={t.title} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{t.title}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{formatCurrency(t.budget)}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5">
              <div className="w-full bg-[var(--muted)] rounded-full h-3 mb-3">
                <div
                  className="gradient-ocean h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (totalSpent / totalBudget) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-[var(--muted-foreground)]">
                <span>Allocated: {formatCurrency(totalSpent)}</span>
                <span>Budget: {formatCurrency(totalBudget)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
