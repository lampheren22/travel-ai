"use client";
import { Menu, Bell, Search, Sun, Moon, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

interface TopBarProps {
  onMenuClick: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

export function TopBar({ onMenuClick, darkMode, onToggleDark }: TopBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const { data: session } = useSession();

  const user = session?.user;
  const initials = user?.name?.charAt(0)?.toUpperCase() ?? "?";

  return (
    <header className="h-16 border-b border-[var(--border)] bg-[var(--card)] flex items-center px-4 gap-3 sticky top-0 z-30">
      <Button variant="ghost" size="icon" onClick={onMenuClick} className="lg:hidden shrink-0">
        <Menu className="w-5 h-5" />
      </Button>

      <div className="flex-1 max-w-md">
        {searchOpen ? (
          <Input
            autoFocus
            placeholder="Search destinations, trips..."
            onBlur={() => setSearchOpen(false)}
            className="h-9"
          />
        ) : (
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-2 text-sm text-[var(--muted-foreground)] px-3 py-2 rounded-xl border border-[var(--border)] w-full hover:bg-[var(--muted)] transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Search destinations, trips...</span>
          </button>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onToggleDark}>
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--secondary)] rounded-full" />
        </Button>

        {user ? (
          <div className="flex items-center gap-2">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name ?? "User"}
                className="w-8 h-8 rounded-full cursor-pointer border-2 border-[var(--border)]"
              />
            ) : (
              <div className="w-8 h-8 gradient-ocean rounded-full flex items-center justify-center text-white text-sm font-semibold cursor-pointer">
                {initials}
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="hidden sm:flex"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        ) : (
          <Button size="sm" onClick={() => signIn("google")}>
            <LogIn className="w-4 h-4" />
            <span className="hidden sm:inline">Sign In</span>
          </Button>
        )}
      </div>
    </header>
  );
}
