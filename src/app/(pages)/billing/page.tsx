"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { subscriptionPlans } from "@/lib/data";
import {
  CreditCard,
  Check,
  Zap,
  Crown,
  Sparkles,
  Shield,
  Star,
  CheckCircle2,
  XCircle,
} from "lucide-react";

const planIcons = {
  free: Sparkles,
  pro: Zap,
  elite: Crown,
};

const planColors = {
  free: "border-[var(--border)]",
  pro: "border-[var(--primary)] shadow-lg",
  elite: "border-amber-400 shadow-lg",
};

function BillingContent() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [selectedPlan, setSelectedPlan] = useState("free");
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const success = searchParams.get("success");
  const canceled = searchParams.get("canceled");

  const getPrice = (price: number) => {
    if (billing === "annual" && price > 0) {
      return Math.round(price * 0.8);
    }
    return price;
  };

  const handleUpgrade = async (planId: string) => {
    if (planId === "free") return;
    setCheckoutLoading(planId);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else if (data.error === "Unauthorized") {
        window.location.href = "/login";
      } else if (data.error === "Stripe not configured") {
        alert("Stripe is not yet configured. Add STRIPE_SECRET_KEY to .env.local");
      }
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setCheckoutLoading(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {success && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/30">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
          <p className="text-sm text-green-800 dark:text-green-400 font-medium">
            Payment successful! Your plan has been upgraded. Welcome to the club ✈️
          </p>
        </div>
      )}
      {canceled && (
        <div className="flex items-center gap-3 p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/30">
          <XCircle className="w-5 h-5 text-amber-600 shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-400">
            Payment canceled. You can upgrade anytime.
          </p>
        </div>
      )}
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Simple, Transparent Pricing</h1>
        <p className="text-[var(--muted-foreground)]">
          Start free. Upgrade when you're ready to travel smarter.
        </p>
      </div>

      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={() => setBilling("monthly")}
          className={`text-sm font-medium transition-colors ${billing === "monthly" ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)]"}`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling(billing === "monthly" ? "annual" : "monthly")}
          className={`relative w-12 h-6 rounded-full transition-colors ${billing === "annual" ? "bg-[var(--primary)]" : "bg-[var(--muted)]"}`}
        >
          <span
            className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${billing === "annual" ? "translate-x-7" : "translate-x-1"}`}
          />
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setBilling("annual")}
            className={`text-sm font-medium transition-colors ${billing === "annual" ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)]"}`}
          >
            Annual
          </button>
          <Badge variant="success" className="text-xs">Save 20%</Badge>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => {
          const Icon = planIcons[plan.id as keyof typeof planIcons];
          const price = getPrice(plan.price);
          const isSelected = selectedPlan === plan.id;

          return (
            <Card
              key={plan.id}
              className={`relative overflow-hidden transition-all duration-200 ${planColors[plan.id as keyof typeof planColors]} ${
                plan.popular ? "scale-105 z-10" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 h-1 gradient-ocean" />
              )}
              {plan.id === "elite" && (
                <div className="absolute top-0 left-0 right-0 h-1 gradient-gold" />
              )}
              {plan.popular && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-[var(--primary)] text-white border-0 text-xs">
                    <Star className="w-3 h-3 mr-1" /> Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                  plan.id === "free" ? "bg-[var(--muted)]" :
                  plan.id === "pro" ? "bg-[var(--primary)]/10" :
                  "bg-amber-100 dark:bg-amber-900/20"
                }`}>
                  <Icon className={`w-5 h-5 ${
                    plan.id === "free" ? "text-[var(--muted-foreground)]" :
                    plan.id === "pro" ? "text-[var(--primary)]" :
                    "text-amber-600"
                  }`} />
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">
                    {price === 0 ? "Free" : `$${price}`}
                  </span>
                  {price > 0 && (
                    <span className="text-[var(--muted-foreground)] text-sm">
                      /{billing === "annual" ? "mo, billed annually" : "mo"}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">{plan.description}</p>
              </CardHeader>

              <CardContent className="space-y-4">
                <Button
                  variant={plan.id === "pro" ? "default" : plan.id === "elite" ? "gold" : "outline"}
                  className="w-full"
                  disabled={checkoutLoading === plan.id}
                  onClick={() => {
                    if (plan.id === "free") {
                      setSelectedPlan("free");
                    } else {
                      handleUpgrade(plan.id);
                    }
                  }}
                >
                  {checkoutLoading === plan.id ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                      Redirecting...
                    </>
                  ) : plan.id === "free" ? (
                    isSelected ? <><Check className="w-4 h-4" /> Current Plan</> : plan.cta
                  ) : (
                    plan.cta
                  )}
                </Button>

                <div className="space-y-2">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                  {plan.limitations.map((limitation) => (
                    <div key={limitation} className="flex items-start gap-2 text-sm text-[var(--muted-foreground)]">
                      <span className="w-4 h-4 shrink-0 flex items-center justify-center text-[var(--muted-foreground)]">—</span>
                      <span>{limitation}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Trust signals */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Shield, title: "Secure Payments", desc: "Stripe-powered, 256-bit SSL encryption. Cancel anytime." },
          { icon: Star, title: "30-Day Guarantee", desc: "Not satisfied? Full refund within 30 days, no questions." },
          { icon: Zap, title: "Instant Access", desc: "Your plan upgrades immediately after payment. No waiting." },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-start gap-3 p-4 rounded-2xl bg-[var(--card)] border border-[var(--border)]">
            <div className="w-8 h-8 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-[var(--primary)]" />
            </div>
            <div>
              <p className="font-semibold text-sm">{title}</p>
              <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Current plan card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-[var(--primary)]" />
            Current Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--muted)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[var(--muted-foreground)]" />
              </div>
              <div>
                <p className="font-semibold">Free Plan</p>
                <p className="text-xs text-[var(--muted-foreground)]">2/3 itineraries used this month</p>
              </div>
            </div>
            <Badge variant="secondary">Active</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function BillingPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-center text-[var(--muted-foreground)]">Loading billing...</div>}>
      <BillingContent />
    </Suspense>
  );
}
