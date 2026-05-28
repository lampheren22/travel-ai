"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Compass,
  Plane,
  DollarSign,
  Map,
  Bookmark,
  MessageSquare,
  Sparkles,
  Home,
  User,
  CreditCard,
  X,
  Zap,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/planner", label: "Trip Planner", icon: Sparkles },
  { href: "/flights", label: "Flights", icon: Plane },
  { href: "/budget", label: "Budget", icon: DollarSign },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/saved", label: "Saved Trips", icon: Bookmark },
  { href: "/assistant", label: "AI Assistant", icon: MessageSquare },
  { href: "/content", label: "Content Studio", icon: Zap },
];

const bottomItems = [
  { href: "/account", label: "Account", icon: User },
  { href: "/billing", label: "Billing", icon: CreditCard },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-[var(--card)] border-r border-[var(--border)] z-50 flex flex-col transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--border)]">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-ocean rounded-lg flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg text-[var(--foreground)]">TravelAI</span>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1 rounded-lg hover:bg-[var(--muted)] text-[var(--muted-foreground)]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-[var(--primary)] text-white shadow-sm"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                )}
              >
                <Icon className="w-4.5 h-4.5 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[var(--border)] space-y-1">
          <div className="px-3 py-3 rounded-xl gradient-card border border-[var(--border)] mb-3">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles className="w-4 h-4 text-[var(--secondary)]" />
              <span className="text-xs font-semibold text-[var(--foreground)]">Free Plan</span>
            </div>
            <p className="text-xs text-[var(--muted-foreground)] mb-2">2/3 itineraries used</p>
            <Link
              href="/billing"
              className="text-xs font-medium text-[var(--primary)] hover:underline"
            >
              Upgrade to Pro →
            </Link>
          </div>
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-[var(--primary)] text-white"
                    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </aside>
    </>
  );
}
