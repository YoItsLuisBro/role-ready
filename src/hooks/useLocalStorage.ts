import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const rawValue = window.localStorage.getItem(key);

      if (!rawValue) {
        return initialValue;
      }

      return JSON.parse(rawValue) as T;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage write failures.
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue] as const;
}
