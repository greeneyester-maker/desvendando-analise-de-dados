import { useCallback } from "react";
import { useLocalStorageString } from "./useLocalStorage";

export type Theme = "light" | "dark";

export function useTheme() {
  const [theme, setTheme] = useLocalStorageString("livro1:theme", detect, "book-theme");

  const apply = useCallback((t: Theme) => {
    setTheme(t);
    document.documentElement.classList.toggle("dark", t === "dark");
  }, [setTheme]);

  const toggle = useCallback(() => {
    apply(theme === "dark" ? "light" : "dark");
  }, [apply, theme]);

  return { theme, setTheme: apply, toggle };
}

function detect(): Theme {
  try {
    const stored = localStorage.getItem("livro1:theme") ?? localStorage.getItem("book-theme");
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}