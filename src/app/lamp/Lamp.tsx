"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { isLit, setLit, useLit } from "./lit";
import { createSwing } from "./swing";
import styles from "./lamp.module.css";

const PULLS = 5;
const WITHIN = 3500;
const DARK_FOR = 2600;

/** Where the pieces of glass fly, in the units of the drawing. */
const GLASS = [
  [-46, 34], [-30, 58], [-12, 44], [4, 66], [20, 48], [36, 60], [50, 30],
];

/**
 * Nothing on the page says that the cord works. Pulling it turns the light off
 * or on. Five quick pulls are too much for the bulb.
 */
export default function Lamp() {
  const lit = useLit();
  const [popped, setPopped] = useState(false);
  const lampRef = useRef<HTMLButtonElement>(null);
  const swingRef = useRef<ReturnType<typeof createSwing>>(null);
  const pullsRef = useRef<number[]>([]);

  // Before the effects of other components, which read the new colors.
  useLayoutEffect(() => {
    document.documentElement.dataset.lamp = lit ? "on" : "off";
  }, [lit]);

  useEffect(() => {
    if (!lampRef.current) return;
    const swing = createSwing(lampRef.current);
    swingRef.current = swing;
    return swing.stop;
  }, []);

  useEffect(() => {
    if (!popped) return;
    // A new bulb, and the light is back.
    const timer = setTimeout(() => {
      setPopped(false);
      setLit(true);
    }, DARK_FOR);
    return () => clearTimeout(timer);
  }, [popped]);

  function pull() {
    swingRef.current?.push(0.28);
    if (popped) return;
    const now = performance.now();
    pullsRef.current = [...pullsRef.current.filter((time) => now - time < WITHIN), now];
    if (pullsRef.current.length < PULLS) {
      setLit(!isLit());
      return;
    }
    pullsRef.current = [];
    swingRef.current?.push(0.25);
    setPopped(true);
    setLit(false);
  }

  return (
    <button
      ref={lampRef}
      aria-label="Light"
      aria-pressed={lit}
      className={styles.lamp}
      data-popped={popped || undefined}
      onClick={pull}
      onPointerEnter={() => swingRef.current?.push(0.07)}
      type="button"
    >
      <span className={styles.cord} />
      <svg aria-hidden="true" viewBox="0 0 160 124">
        <circle className={styles.bulb} cx="80" cy="62" r="17" />
        {popped && (
          <g className={styles.glass}>
            {GLASS.map(([x, y]) => (
              <path
                key={x}
                d="M74 66l11-4 1 11z"
                style={{ "--x": `${x}px`, "--y": `${y}px` } as CSSProperties}
              />
            ))}
          </g>
        )}
        <path className={styles.shade} d="M72 0h16v10c30 4 50 24 52 52H20c2-28 22-48 52-52z" />
        <g className={styles.pull}>
          <path d="M116 62v44" />
          <circle cx="116" cy="111" r="5" />
        </g>
      </svg>
    </button>
  );
}
