import { useSyncExternalStore } from "react";
import { KEY } from "./beforePaint";

function subscribe(change: () => void) {
  addEventListener("storage", change);
  addEventListener(KEY, change);
  return () => {
    removeEventListener("storage", change);
    removeEventListener(KEY, change);
  };
}

export const isLit = () => localStorage.getItem(KEY) !== "off";

export function setLit(lit: boolean) {
  localStorage.setItem(KEY, lit ? "on" : "off");
  dispatchEvent(new Event(KEY));
}

/** Whether the light is on. The browser remembers it. */
export const useLit = () => useSyncExternalStore(subscribe, isLit, () => true);
