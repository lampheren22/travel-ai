"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Zap,
  Video,
  AtSign,
  FileText,
  List,
  Copy,
  Download,
  Sparkles,
  CheckSquare,
  Camera,
  Globe,
} from "lucide-react";

const contentTypes = [
  { id: "tiktok", label: "TikTok Script", icon: Video, color: "text-pink-500 bg-pink-50 dark:bg-pink-900/20" },
  { id: "instagram", label: "Instagram Caption", icon: AtSign, color: "text-purple-500 bg-purple-50 dark:bg-purple-900/20" },
  { id: "blog", label: "Travel Blog Post", icon: FileText, color: "text-blue-500 bg-blue-50 dark:bg-blue-900/20" },
  { id: "youtube", label: "YouTube Hook", icon: Camera, color: "text-red-500 bg-red-50 dark:bg-red-900/20" },
  { id: "packing", label: "Packing List", icon: List, color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" },
  { id: "checklist", label: "Travel Checklist", icon: CheckSquare, color: "text-amber-500 bg-amber-50 dark:bg-amber-900/20" },
];

const sampleContent: Record<string, string> = {
  tiktok: `🎬 TikTok Script: Japan Budget Trip

[HOOK - 0-3s]
"I went to Japan for 10 days... for under $2,500. Here's exactly how."

[BUILD - 3-10s]
*Show flights screen* "Round trip flights: $782 flying on a Tuesday instead of Friday — saved me $398 right there."

[VALUE - 10-25s]
*Show Tokyo footage* "Tokyo is actually budget-friendly if you know the secrets:
- Breakfast at 7-Eleven: $3
- Ramen lunch: $8
- Bento from convenience store: $5
That's under $20 a day for food in one of the world's most expensive cities."

[CTA - 25-30s]
"Full itinerary with every cost breakdown linked in bio. Save this for your Japan trip 🇯🇵"

[Trending sounds: Lo-fi Japan beats / Aesthetic travel music]
[Hashtags: #japantravel #budgettravel #travelhacks #japan2025]`,

  instagram: `✈️ 10 days in Japan. $2,473 total. Here's proof that budget travel doesn't mean sacrificing experiences.

→ Flights: $782 (flew Tuesday, not Friday)
→ Accommodation: $450 (mix of hostels + budget hotels)
→ Food: $320 (konbini breakfasts are life-changing)
→ Activities: $180 (so many free temples & shrines)
→ JR Pass: $300 (saved $200+ in train costs)

The secret? Flying midweek, buying JR Pass before departure, and eating like a local.

Japan might surprise you with how affordable it can be when you plan smart 🌸

Save this post if you're dreaming of Japan ⬆️

#JapanTravel #BudgetTravel #TravelTips #Japan2025 #BackpackingJapan #TravelHacks #VisitJapan #TokyoTravel #KyotoJapan #SoloTravel`,

  blog: `# How I Traveled Japan for 10 Days on a $2,500 Budget (Complete Breakdown)

When most people think Japan, they think expensive. I thought the same — until I actually went and came back with $53 to spare.

Here's my complete cost breakdown for 10 days covering Tokyo, Kyoto, and Osaka.

## The Numbers

**Total spent: $2,473**

| Category | Budget | Actual |
|----------|--------|--------|
| Flights | $900 | $782 |
| Accommodation | $500 | $450 |
| Food | $350 | $320 |
| Activities | $200 | $180 |
| Transportation | $350 | $291 |
| Miscellaneous | $200 | $450 |

## The Biggest Money-Saving Moves

### 1. I flew on a Tuesday
This single decision saved me $398. The same JFK-NRT route was $1,180 on Friday and $782 on Tuesday. Airlines have been doing this for decades but most travelers still don't check.

### 2. I bought the JR Pass before leaving home
You cannot buy a JR Pass inside Japan. I paid $300 for a 7-day unlimited shinkansen pass that would have cost me $487 if I'd bought individual tickets...`,

  youtube: `🎬 YouTube Shorts Hook Options for Japan Budget Trip:

HOOK #1 (Curiosity):
"I spent 10 days in Japan and came home with money left over. The travel industry doesn't want you to know this..."

HOOK #2 (Shocking Stat):
"Japan is CHEAPER than New York City if you know 3 simple things..."

HOOK #3 (Relatable Pain):
"Everyone told me Japan was too expensive. They were wrong, and I can prove it in 60 seconds."

HOOK #4 (Direct Value):
"Complete Japan trip cost breakdown: 10 days, 3 cities, $2,473 total — every single expense"

---
Best performing hook for travel niche: Hook #3 (relatable objection)
Recommended video length: 45-60 seconds for Shorts
CTA: "Full itinerary in the comments 👇"`,

  packing: `📦 Ultimate Japan Packing List

CLOTHING (10 days)
□ 5x Shirts/tops
□ 2x Pants/jeans
□ 1x Dress/smart outfit (for nice restaurants)
□ 7x Underwear
□ 7x Socks
□ 1x Light jacket
□ 1x Rain jacket/packable
□ Comfortable walking shoes (10k+ steps/day!)
□ Slip-on shoes (for temples — lots of shoe removal)

TECH & DOCUMENTS
□ Passport (valid 6+ months)
□ JR Pass (order before leaving!)
□ Pocket WiFi or SIM card (essential)
□ Power bank (10,000mAh+)
□ Universal adapter (Japan uses Type A)
□ Camera or phone gimbal
□ Earbuds

HEALTH & TOILETRIES
□ Travel-size toiletries
□ Sunscreen (Japanese sunscreen is incredible — buy locally)
□ Any prescription medications + extra supply
□ Motion sickness pills (for shinkansen)
□ Blister prevention / plasters

JAPAN SPECIFICS
□ Cash (yen) — Japan is still largely cash-based
□ Small bills (¥1,000 notes for vending machines)
□ Portable chopsticks (eco-friendly)
□ Tote bag (for purchases, save plastic)
□ IC Card or Suica card (public transport)`,

  checklist: `✅ Japan Trip Checklist

3 MONTHS BEFORE
□ Book flights (Tuesday/Wednesday = cheapest)
□ Research accommodation and book popular areas early
□ Apply for JR Pass (ship to your address)
□ Check passport validity (6+ months required)
□ Purchase travel insurance

1 MONTH BEFORE
□ Confirm JR Pass delivery
□ Book must-do experiences: TeamLab, ramen experiences
□ Reserve popular restaurants (especially sushi omakase)
□ Download Google Translate (Japanese camera mode)
□ Research IC Card (Suica) setup

1 WEEK BEFORE
□ Notify bank of travel
□ Exchange some cash to yen (get ~¥50,000 for arrival)
□ Download offline maps
□ Pack (see packing list)
□ Check weather forecast
□ Organize all booking confirmations

DAY BEFORE
□ Fully charge all devices
□ Check in for flight (24hrs out)
□ Confirm hotel check-in time
□ Pack carry-on with essentials
□ Review Day 1 itinerary

ON ARRIVAL
□ Activate JR Pass at airport JR desk
□ Get Suica IC Card at airport
□ Buy pocket WiFi / activate SIM
□ Exchange remaining cash if needed
□ Text family you arrived safely`,
};

export default function ContentPage() {
  const [selectedType, setSelectedType] = useState("tiktok");
  const [destination, setDestination] = useState("Japan");
  const [generated, setGenerated] = useState(true);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setGenerated(true);
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleContent[selectedType] || "");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentContent = sampleContent[selectedType] || "";

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Zap className="w-6 h-6 text-[var(--primary)]" />
          Content Studio
        </h1>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">
          Generate viral travel content for TikTok, Instagram, YouTube, and more
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Content Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {contentTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      selectedType === type.id
                        ? "bg-[var(--primary)] text-white"
                        : "hover:bg-[var(--muted)] text-[var(--foreground)]"
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${selectedType === type.id ? "bg-white/20" : type.color}`}>
                      <Icon className={`w-4 h-4 ${selectedType === type.id ? "text-white" : ""}`} />
                    </div>
                    {type.label}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Trip Destination</label>
                <Input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Japan, Bali, Europe..."
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium">Tone</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Casual", "Professional", "Funny", "Inspiring"].map((t) => (
                    <button
                      key={t}
                      className="px-3 py-1.5 rounded-xl text-xs border border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <Button onClick={handleGenerate} className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Generate Content
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          {generated ? (
            <Card className="h-full flex flex-col">
              <CardHeader className="border-b border-[var(--border)] pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const ct = contentTypes.find((c) => c.id === selectedType);
                      if (!ct) return null;
                      const Icon = ct.icon;
                      return (
                        <>
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${ct.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <CardTitle className="text-base">{ct.label}</CardTitle>
                        </>
                      );
                    })()}
                    <Badge variant="success" className="ml-2">AI Generated</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={handleCopy}>
                      {copied ? <><CheckSquare className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy</>}
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-3.5 h-3.5" /> Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-5 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm text-[var(--foreground)] font-sans leading-relaxed">
                  {currentContent}
                </pre>
              </CardContent>
            </Card>
          ) : (
            <Card className="h-96 flex items-center justify-center">
              <div className="text-center">
                <Zap className="w-12 h-12 text-[var(--muted-foreground)] mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Ready to create viral content</h3>
                <p className="text-sm text-[var(--muted-foreground)] mb-4">
                  Select a content type and click Generate
                </p>
                <Button onClick={handleGenerate}>
                  <Sparkles className="w-4 h-4" /> Generate Now
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Pro banner */}
      <Card className="gradient-hero text-white overflow-hidden">
        <CardContent className="p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold">Upgrade to Pro for unlimited content</h3>
              <p className="text-white/80 text-sm">Generate unlimited TikTok scripts, Instagram captions, blog posts, and more with your saved trips.</p>
            </div>
          </div>
          <Button className="bg-white text-[var(--primary)] hover:bg-white/90 shrink-0 font-semibold">
            Go Pro — $19/mo
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
