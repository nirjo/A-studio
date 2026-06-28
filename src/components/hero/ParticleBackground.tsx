"use client";

import { useMemo } from "react";

export function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 6}s`,
        size: `${2 + Math.random() * 4}px`,
        color: ["#00B7FF", "#FF007F", "#FFD400"][i % 3],
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: 0.5,
          }}
        />
      ))}
      <div className="ink-splash top-[10%] left-[5%] h-64 w-64 bg-cyan-brand/30" />
      <div className="ink-splash top-[60%] right-[10%] h-48 w-48 bg-magenta-brand/25" />
      <div className="ink-splash bottom-[20%] left-[40%] h-56 w-56 bg-yellow-brand/20" />
    </div>
  );
}
