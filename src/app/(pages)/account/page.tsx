"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Bell,
  Shield,
  Globe,
  Moon,
  Plane,
  Camera,
  Edit3,
  MapPin,
} from "lucide-react";

const travelPreferences = ["Adventure", "Foodie", "Cultural", "Beach", "Mountain", "City", "Wellness"];
const currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "CAD"];

export default function AccountPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <User className="w-6 h-6 text-[var(--primary)]" />
        Account Settings
      </h1>

      {/* Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <User className="w-4 h-4 text-[var(--primary)]" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 gradient-ocean rounded-full flex items-center justify-center text-white text-2xl font-bold">
                N
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[var(--primary)] text-white flex items-center justify-center shadow-md">
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <p className="font-semibold text-lg">Nicolas Lamphere</p>
              <p className="text-sm text-[var(--muted-foreground)]">nicolaslamphere@gmail.com</p>
              <Badge variant="secondary" className="mt-1 text-xs">Free Plan</Badge>
            </div>
            <Button variant="outline" size="sm" className="ml-auto">
              <Edit3 className="w-3.5 h-3.5" /> Edit
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">First Name</label>
              <Input defaultValue="Nicolas" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Last Name</label>
              <Input defaultValue="Lamphere" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email</label>
              <Input defaultValue="nicolaslamphere@gmail.com" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Home Airport</label>
              <div className="relative">
                <Plane className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
                <Input className="pl-9" placeholder="e.g. JFK, LAX, ORD" />
              </div>
            </div>
          </div>

          <Button>Save Changes</Button>
        </CardContent>
      </Card>

      {/* Travel Preferences */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[var(--primary)]" />
            Travel Preferences
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Travel Style</label>
            <div className="flex flex-wrap gap-2">
              {travelPreferences.map((pref) => (
                <button
                  key={pref}
                  className="px-3 py-1.5 rounded-xl text-sm border border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors"
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Preferred Currency</label>
              <select className="w-full h-10 rounded-xl border border-[var(--input)] bg-[var(--background)] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]">
                {currencies.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Budget Style</label>
              <select className="w-full h-10 rounded-xl border border-[var(--input)] bg-[var(--background)] px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]">
                <option>Budget traveler</option>
                <option>Mid-range</option>
                <option>Luxury</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Bell className="w-4 h-4 text-[var(--primary)]" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Flight price alerts", desc: "Get notified when prices drop on your saved routes", enabled: true },
            { label: "AI travel recommendations", desc: "Weekly personalized destination suggestions", enabled: true },
            { label: "Trip reminders", desc: "Reminders 7 days and 1 day before your trip", enabled: false },
            { label: "New hidden gems", desc: "When AI discovers new underrated destinations", enabled: false },
          ].map(({ label, desc, enabled }) => (
            <div key={label} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{desc}</p>
              </div>
              <button
                className={`relative w-10 h-5.5 rounded-full transition-colors ${enabled ? "bg-[var(--primary)]" : "bg-[var(--muted)]"}`}
                style={{ height: "22px", width: "42px" }}
              >
                <span
                  className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform`}
                  style={{
                    width: "18px",
                    height: "18px",
                    transform: enabled ? "translateX(22px)" : "translateX(2px)",
                  }}
                />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Shield className="w-4 h-4 text-[var(--primary)]" />
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full sm:w-auto">Change Password</Button>
          <Button variant="outline" className="w-full sm:w-auto">Enable Two-Factor Auth</Button>
          <div className="pt-2 border-t border-[var(--border)]">
            <Button variant="destructive" size="sm">Delete Account</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
