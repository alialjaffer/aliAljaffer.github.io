"use client";

import { useEffect, useRef } from "react";
import { createGradient, type Gradient as Drawing } from "./gradient";
import { isLit, useLit } from "./lit";
import styles from "./lamp.module.css";

type Canvas = HTMLCanvasElement & { drawing?: Drawing | null };

/** Runs while the page is still arriving, so the first thing on it is the real gradient. */
const DRAW = `{const c=document.currentScript.previousElementSibling;c.drawing=(${createGradient})(c,document.documentElement.dataset.lamp!=="off")}`;

/** The color behind the page. Under a long text only its foot shows. */
export default function Gradient({ band = false }: { band?: boolean }) {
  const lit = useLit();
  const canvasRef = useRef<Canvas>(null);
  const drawingRef = useRef<Drawing>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const drawing = canvas.drawing ?? createGradient(canvas, isLit());
    delete canvas.drawing;
    drawingRef.current = drawing;
    return () => drawing?.stop();
  }, []);

  useEffect(() => drawingRef.current?.set(isLit()), [lit]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`${styles.gradient} ${band ? styles.band : ""}`}
        suppressHydrationWarning
      />
      <script dangerouslySetInnerHTML={{ __html: DRAW }} suppressHydrationWarning />
    </>
  );
}
