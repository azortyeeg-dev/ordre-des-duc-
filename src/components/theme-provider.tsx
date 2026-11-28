"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

// ============================================================
//  GESTION DU THÈME (dark mode / light mode)
//  - Thème par défaut : sombre (le design est pensé « nuit »)
//  - Choix mémorisé dans localStorage ("odd-theme")
//  - Le script anti-FOUC de layout.tsx applique la classe
//    « dark » avant le premier rendu pour éviter tout flash.
// ============================================================

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  // Lecture des préférences au montage (client uniquement)
  useEffect(() => {
    const stored = window.localStorage.getItem("odd-theme") as Theme | null;
    const prefersLight = window.matchMedia(
      "(prefers-color-scheme: light)"
    ).matches;
    setTheme(stored ?? (prefersLight ? "light" : "dark"));
  }, []);

  // Application du thème + persistance
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem("odd-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    []
  );

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
