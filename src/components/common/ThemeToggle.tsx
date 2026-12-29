"use client";

import { Leaf, Sun } from "lucide-react";
import { useSiteTheme } from "@/components/common/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className }: ThemeToggleProps) {
  const { theme, setTheme, toggleTheme } = useSiteTheme();

  if (compact) {
    const isNature = theme === "nature";
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch colour theme (current: ${
          isNature ? "Nature Forest & Cream" : "Classic Navy & Orange"
        })`}
        title={isNature ? "Switch to Classic Theme" : "Switch to Forest & Cream Theme"}
        className={cn(
          "inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-theme-border bg-theme-surface text-brand-primary transition-colors hover:bg-theme-soft",
          className
        )}
      >
        {isNature ? (
          <Leaf className="h-4 w-4 text-brand-primary" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4 text-brand-secondary" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <div
      role="group"
      aria-label="Colour theme selector"
      className={cn(
        "inline-flex items-center rounded-[4px] border border-theme-border bg-theme-surface p-0.5",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setTheme("nature")}
        aria-pressed={theme === "nature"}
        title="Forest Green & Cream theme"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 font-[family-name:var(--font-poppins)] text-[11px] font-semibold transition-colors",
          theme === "nature"
            ? "bg-[#244B35] text-white"
            : "text-theme-muted hover:text-theme-heading"
        )}
      >
        <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Forest</span>
      </button>
      <button
        type="button"
        onClick={() => setTheme("classic")}
        aria-pressed={theme === "classic"}
        title="Classic Navy & Orange theme"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-1.5 font-[family-name:var(--font-poppins)] text-[11px] font-semibold transition-colors",
          theme === "classic"
            ? "bg-[#16324F] text-[#F9A032]"
            : "text-theme-muted hover:text-theme-heading"
        )}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Classic</span>
      </button>
    </div>
  );
}
