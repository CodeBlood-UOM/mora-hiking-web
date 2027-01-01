/* ============================================================================
 * MORA HIKING CLUB â€” LIGHT / DARK THEME CONTEXT HOOK
 * ----------------------------------------------------------------------------
 *
 * What this file does:
 * - Uses React 19's useSyncExternalStore to stay cleanly in sync with
 *   <html data-theme="light | dark"> and localStorage with zero effect-based
 *   re-renders and zero hydration mismatch.
 * - Exposes { theme, setTheme, toggleTheme } to any client component.
 * ============================================================================ */

"use client";

import {
  createContext,
  useCallback,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "mhc-theme";
const THEME_EVENT = "mhc-theme-change";

interface ThemeContextValue {
  /** Current active theme ("light" or "dark"). */
  theme: ThemeMode;
  /** Switch directly to a specific theme. */
  setTheme: (nextTheme: ThemeMode) => void;
  /** Toggle between Light and Dark themes. */
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Read the active theme applied on <html> (runs on the client). */
function getClientTheme(): ThemeMode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

/** Deterministic server snapshot during SSR/prerender. */
function getServerTheme(): ThemeMode {
  return "light";
}

/** Subscribe to both local toggle events and cross-tab storage updates. */
function subscribeTheme(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  function handleStorage(event: StorageEvent) {
    if (event.key === STORAGE_KEY) {
      const next: ThemeMode = event.newValue === "dark" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      onStoreChange();
    }
  }

  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

/** Apply the theme attribute on <html>, persist it, and notify listeners. */
function writeTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", mode);
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Ignore storage errors in private browsing modes.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    getServerTheme
  );

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    writeTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = getClientTheme() === "dark" ? "light" : "dark";
    writeTheme(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/** Hook for reading or toggling the active Light/Dark theme. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside a ThemeProvider");
  }
  return context;
}
