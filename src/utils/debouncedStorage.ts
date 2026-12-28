import { useEffect, useRef, useState } from "react";

export function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function useDebouncedLocalStorage<T>(
  key: string,
  initialFallback: T,
  delayMs = 350
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readStorageJson<T>(key, initialFallback));
  const latestRef = useRef<T>(value);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    latestRef.current = value;
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(key, JSON.stringify(latestRef.current));
      } catch {
        // ignore quota/private mode errors
      }
    }, delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [key, value, delayMs]);

  useEffect(() => {
    return () => {
      try {
        localStorage.setItem(key, JSON.stringify(latestRef.current));
      } catch {
        // ignore
      }
    };
  }, [key]);

  return [value, setValue];
}
