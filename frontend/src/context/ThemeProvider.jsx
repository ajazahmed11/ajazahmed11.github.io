import { useCallback, useEffect, useState } from "react";
import { DEFAULT_THEME_ID, THEMES } from "../data/themes";
import { ThemeContext } from "./themeContext";

const STORAGE_KEY = "ajaz-theme";
const VALID_IDS = new Set(THEMES.map((t) => t.id));

function getInitialTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr && VALID_IDS.has(attr)) return attr;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && VALID_IDS.has(stored)) return stored;
  return DEFAULT_THEME_ID;
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", themeId);
    localStorage.setItem(STORAGE_KEY, themeId);
  }, [themeId]);

  const cycleTheme = useCallback(() => {
    setThemeId((current) => {
      const idx = THEMES.findIndex((t) => t.id === current);
      const next = THEMES[(idx + 1) % THEMES.length];
      return next.id;
    });
  }, []);

  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  return (
    <ThemeContext.Provider
      value={{
        themeId,
        activeTheme,
        themes: THEMES,
        setThemeId,
        cycleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
