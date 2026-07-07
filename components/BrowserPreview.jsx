"use client";
import { useEffect, useRef, useState } from "react";

const DESKTOP_WIDTH = 1440;
const DESKTOP_HEIGHT = 900;

export function BrowserPreview({ url, name }) {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.25);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.offsetWidth;
      setScale(width / DESKTOP_WIDTH);
    };

    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="monitor-wrapper flex flex-col items-center">
      {/* ── Monitor body ── */}
      <div
        className="monitor-frame relative w-full overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top bezel with webcam dot */}
        <div className="monitor-top-bezel flex items-center justify-center">
          <span className="monitor-webcam" />
        </div>

        {/* Browser chrome inside the "screen" */}
        <div className="monitor-browser-bar flex items-center gap-2 px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="monitor-dot red" />
            <span className="monitor-dot yellow" />
            <span className="monitor-dot green" />
          </div>
          <div className="monitor-url-bar flex-1">
            <span className="truncate text-[10px]">
              {url.replace(/^https?:\/\//, "")}
            </span>
          </div>
        </div>

        {/* Screen / iframe area */}
        <div
          ref={containerRef}
          className="relative w-full overflow-hidden"
          style={{
            aspectRatio: `${DESKTOP_WIDTH} / ${DESKTOP_HEIGHT}`,
            background: "#0a0a0f",
          }}
        >
          <iframe
            src={url}
            title={`${name} — live preview`}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            style={{
              width: `${DESKTOP_WIDTH}px`,
              height: `${DESKTOP_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              border: "none",
              position: "absolute",
              top: 0,
              left: 0,
              pointerEvents: isHovered ? "auto" : "none",
            }}
          />

          {/* Screen glare overlay */}
          <div className="monitor-screen-glare" />

          {/* Hover interaction hint */}
          <div
            className="monitor-interact-hint"
            style={{
              opacity: isHovered ? 0 : 1,
              pointerEvents: "none",
            }}
          >
            <span>🖱️ Hover to interact</span>
          </div>
        </div>

        {/* Bottom bezel with brand logo accent */}
        <div className="monitor-bottom-bezel">
          <span className="monitor-brand-line" />
        </div>
      </div>

      {/* ── Stand / Neck ── */}
      <div className="monitor-neck" />

      {/* ── Base ── */}
      <div className="monitor-base" />
    </div>
  );
}