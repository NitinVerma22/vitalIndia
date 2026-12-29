"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

export type SiteTheme = "nature" | "classic";

export const THEME_STORAGE_KEY = "vital-india-theme";
const THEME_EVENT = "vital-india-theme-change";

interface ThemeContextValue {
  theme: SiteTheme;
  setTheme: (next: SiteTheme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "nature",
  setTheme: () => {},
  toggleTheme: () => {},
});

function readClientTheme(): SiteTheme {
  if (typeof document === "undefined") return "nature";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "classic" || attr === "nature") return attr;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "classic") return "classic";
  } catch {
    // Ignore storage access restriction
  }
  return "nature";
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) {
      const next = e.newValue === "classic" ? "classic" : "nature";
      document.documentElement.setAttribute("data-theme", next);
      callback();
    }
  };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    readClientTheme,
    (): SiteTheme => "nature"
  );

  const setTheme = useCallback((next: SiteTheme) => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage access restriction
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = readClientTheme();
    setTheme(current === "nature" ? "classic" : "nature");
  }, [setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useSiteTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
