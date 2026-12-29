"use client";

import { useEffect, useRef } from "react";

const PARTICLES = [
  { left: "8%", top: "18%", size: 3, delay: 0 },
  { left: "22%", top: "72%", size: 2, delay: 1.8 },
  { left: "36%", top: "32%", size: 2, delay: 3.1 },
  { left: "52%", top: "82%", size: 3, delay: 0.9 },
  { left: "64%", top: "22%", size: 2, delay: 2.4 },
  { left: "78%", top: "58%", size: 3, delay: 1.2 },
  { left: "88%", top: "30%", size: 2, delay: 3.6 },
  { left: "14%", top: "48%", size: 2, delay: 2.8 },
];

export function SiteBackground() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      target.x = event.clientX / window.innerWidth - 0.5;
      target.y = event.clientY / window.innerHeight - 0.5;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.045;
      current.y += (target.y - current.y) * 0.045;
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translate3d(${current.x * 26}px, ${current.y * 22}px, 0)`;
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
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ivory"
    >
      {/* fine grid */}
      <div className="editorial-grid-bg absolute inset-0 opacity-70" />

      {/* slow-rotating conic aurora */}
      <div
        className="spin-slow absolute left-1/2 top-1/2 h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.16]"
        style={{
          background:
            "conic-gradient(from 120deg at 50% 50%, rgba(99,102,241,0.55), transparent 28%, rgba(34,211,238,0.35) 52%, transparent 72%, rgba(168,85,247,0.5))",
          filter: "blur(90px)",
        }}
      />

      {/* drifting orbs with gentle pointer parallax */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div className="orb-drift absolute -left-32 -top-40 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.36),transparent_65%)] blur-3xl" />
        <div className="orb-drift-reverse absolute right-[-12%] top-[18%] h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.28),transparent_65%)] blur-3xl" />
        <div className="orb-drift-reverse absolute bottom-[-18%] left-[18%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_65%)] blur-3xl" />
        <div className="orb-drift absolute bottom-[8%] right-[22%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.22),transparent_68%)] blur-3xl" />
      </div>

      {/* twinkling particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-[#A5B4FC]"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            boxShadow: "0 0 10px rgba(165,180,252,0.7)",
          }}
        />
      ))}

      {/* soft vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(5,8,22,0.55)_100%)]" />
    </div>
  );
}
