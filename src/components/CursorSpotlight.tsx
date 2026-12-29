"use client";

import { useEffect, useRef } from "react";

/**
 * A soft spotlight that glides after the pointer (lerp-smoothed, no jitter).
 * Pointer-device only; disabled for reduced motion and touch screens.
 */
export function CursorSpotlight() {
  const outerRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 3 };
    const outer = { x: target.x, y: target.y };
    const core = { x: target.x, y: target.y };
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const tick = () => {
      outer.x += (target.x - outer.x) * 0.07;
      outer.y += (target.y - outer.y) * 0.07;
      core.x += (target.x - core.x) * 0.18;
      core.y += (target.y - core.y) * 0.18;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outer.x - 320}px, ${outer.y - 320}px, 0)`;
      }
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${core.x - 38}px, ${core.y - 38}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      <div
        ref={outerRef}
        className="absolute left-0 top-0 h-[640px] w-[640px] rounded-full opacity-70 mix-blend-screen will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(124,140,255,0.16) 0%, rgba(103,232,249,0.08) 35%, rgba(168,85,247,0.05) 55%, transparent 70%)",
        }}
      />
      <div
        ref={coreRef}
        className="absolute left-0 top-0 h-[76px] w-[76px] rounded-full opacity-80 mix-blend-screen will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(165,180,252,0.35) 0%, rgba(103,232,249,0.14) 45%, transparent 75%)",
        }}
      />
    </div>
  );
}
