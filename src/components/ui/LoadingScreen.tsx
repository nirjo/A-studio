"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`loading-screen ${hidden ? "hidden" : ""}`}>
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-24 w-24 animate-pulse-glow rounded-full p-1">
          <div className="gradient-cmyk absolute inset-0 rounded-full opacity-30 blur-xl" />
          <Image
            src="/logo1.png"
            alt="Aiel Design & Printing Studio"
            width={96}
            height={96}
            className="relative rounded-full"
            priority
          />
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full gradient-cmyk animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
