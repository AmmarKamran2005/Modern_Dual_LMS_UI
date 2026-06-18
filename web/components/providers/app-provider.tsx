"use client";

import * as React from "react";
import type { Mode } from "@/lib/types";

interface AppContextValue {
  mode: Mode;
  setMode: (mode: Mode) => void;
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
}

const AppContext = React.createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = React.useState<Mode>("coaching");
  const [commandOpen, setCommandOpen] = React.useState(false);

  const setMode = React.useCallback((next: Mode) => {
    setModeState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("edusphere:mode", next);
    }
  }, []);

  React.useEffect(() => {
    const stored = window.localStorage.getItem("edusphere:mode") as Mode | null;
    if (stored === "coaching" || stored === "school") setModeState(stored);
  }, []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AppContext.Provider value={{ mode, setMode, commandOpen, setCommandOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = React.useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
