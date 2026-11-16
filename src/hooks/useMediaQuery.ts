import { useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(callback: () => void, query: string) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    (callback) => subscribe(callback, REDUCED_MOTION_QUERY),
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

export function useFinePointer() {
  return useSyncExternalStore(
    (callback) => subscribe(callback, FINE_POINTER_QUERY),
    () => window.matchMedia(FINE_POINTER_QUERY).matches,
    () => false,
  );
}

export function useMediaQuery(query: string, fallback = false) {
  return useSyncExternalStore(
    (callback) => subscribe(callback, query),
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}
