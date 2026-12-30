"use client";

import { useEffect, useRef } from "react";
import { createGradient } from "./gradient";
import { isLit, useLit } from "./lit";
import styles from "./lamp.module.css";

/** The color behind the page. Under a long text only its foot shows. */
export default function Gradient({ band = false }: { band?: boolean }) {
  const lit = useLit();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gradientRef = useRef<ReturnType<typeof createGradient>>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const gradient = createGradient(canvasRef.current, isLit());
    gradientRef.current = gradient;
    return () => gradient?.stop();
  }, []);

  useEffect(() => gradientRef.current?.set(lit), [lit]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`${styles.gradient} ${band ? styles.band : ""}`}
    />
  );
}
