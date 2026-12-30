export const KEY = "lamp";

/** Runs before the first paint, so a dark page never flashes light. */
export const BEFORE_PAINT = `try{document.documentElement.dataset.lamp=localStorage.getItem("${KEY}")==="off"?"off":"on"}catch{}`;
