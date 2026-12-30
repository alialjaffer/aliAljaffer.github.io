"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Excalidraw = dynamic(() => import("./Drawing"), { ssr: false });

interface ExcalidrawViewerProps {
  src?: string;
  height?: string | number;
  /** The id of the element, such as a frame, that fills the first view. */
  start?: string;
}

type SceneData = {
  elements?: { id: string }[];
  appState?: Record<string, unknown>;
  files?: Record<string, unknown>;
};

type ExcalidrawAPI = {
  getAppState: () => { width: number; scrollX: number; zoom: { value: number } };
  updateScene: (scene: { appState: Record<string, unknown> }) => void;
  scrollToContent: (
    target: unknown,
    opts: { fitToViewport: true; viewportZoomFactor: number; animate: false },
  ) => void;
};

export default function ExcalidrawViewer({
  src,
  height = 500,
  start,
}: ExcalidrawViewerProps) {
  const [data, setData] = useState<SceneData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [api, setApi] = useState<ExcalidrawAPI | null>(null);
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (visible || !el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      io.disconnect();
    }, { rootMargin: "200px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!api || !data) return;
    let cancelled = false;
    const id = window.setTimeout(() => {
      if (cancelled) return;
      const first = start && data.elements?.find((element) => element.id === start);
      if (first) {
        api.scrollToContent(first, {
          fitToViewport: true,
          viewportZoomFactor: 0.95,
          animate: false,
        });
        return;
      }
      const s = api.getAppState();
      api.updateScene({
        appState: {
          scrollX: s.scrollX + (s.width * 3) / s.zoom.value,
        },
      });
    }, 0);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
    };
  }, [api, data, start]);

  useEffect(() => {
    if (!src || !visible) return;
    const ac = new AbortController();
    fetch(src, { signal: ac.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((json: SceneData) => {
        setData(json);
      })
      .catch((e: Error) => {
        if (e.name === "AbortError") return;
        setError(e.message);
      });
    return () => ac.abort();
  }, [src, visible]);

  const failure = src ? error : "No src provided";
  if (failure) {
    return (
      <div className="rounded border border-red-200 p-4 text-sm text-red-600">
        Failed to load drawing: {failure}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-drawing
      style={{ height: typeof height === "number" ? `${height}px` : height }}
      className="relative my-6 overflow-hidden rounded border border-rule"
    >
      {!api && (
        <p className="absolute inset-0 grid place-items-center text-sm text-muted">
          Loading drawing…
        </p>
      )}
      {data && (
        <Excalidraw
          excalidrawAPI={(a) => setApi(a as unknown as ExcalidrawAPI)}
          initialData={{
            elements: (data.elements ?? []) as never,
            appState: {
              ...(data.appState ?? {}),
              viewModeEnabled: true,
              zenModeEnabled: true,
              zoom: { value: 0.2 },
            } as never,
            files: (data.files ?? {}) as never,
            scrollToContent: true,
          }}
          viewModeEnabled
          zenModeEnabled
        />
      )}
    </div>
  );
}
