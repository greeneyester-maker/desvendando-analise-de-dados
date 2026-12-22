import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T, legacyKey?: string) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
      return raw !== null ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage indisponível */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export function useLocalStorageString<T extends string>(
  key: string,
  initial: T | (() => T),
  legacyKey?: string,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored =
        localStorage.getItem(key) ?? (legacyKey ? localStorage.getItem(legacyKey) : null);
      if (stored !== null) return stored as T;
    } catch {
      /* ignore */
    }
    return typeof initial === "function" ? (initial as () => T)() : initial;
  });
  const set = useCallback(
    (v: T) => {
      setValue(v);
      try {
        localStorage.setItem(key, v);
      } catch {
        /* ignore */
      }
    },
    [key],
  );
  return [value, set] as const;
}