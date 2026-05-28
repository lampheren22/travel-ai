"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "gold";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          {
            "bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 shadow-sm": variant === "default",
            "bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:opacity-90 shadow-sm": variant === "secondary",
            "border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]": variant === "outline",
            "bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]": variant === "ghost",
            "bg-red-500 text-white hover:bg-red-600": variant === "destructive",
            "gradient-gold text-white hover:opacity-90 shadow-sm": variant === "gold",
          },
          {
            "h-8 px-3 text-sm": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
            "h-10 w-10 p-0": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
