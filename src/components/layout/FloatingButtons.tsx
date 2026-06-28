"use client";

import { ArrowUp, Facebook, Instagram, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { brand } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const buttons = [
    {
      href: `https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, "")}`,
      icon: MessageCircle,
      label: "WhatsApp",
      color: "bg-green-500 hover:bg-green-600",
      external: true,
    },
    {
      href: `tel:${brand.phone}`,
      icon: Phone,
      label: "Call",
      color: "bg-cyan-brand hover:bg-cyan-brand/90",
      external: false,
    },
    {
      href: brand.social.instagram,
      icon: Instagram,
      label: "Instagram",
      color: "bg-gradient-to-br from-purple-500 to-pink-500 hover:opacity-90",
      external: true,
    },
    {
      href: brand.social.facebook,
      icon: Facebook,
      label: "Facebook",
      color: "bg-blue-600 hover:bg-blue-700",
      external: true,
    },
  ];

  return (
    <>
      {/* Floating Action Buttons */}
      <div className="fixed right-4 bottom-4 z-40 flex flex-col gap-3">
        {buttons.map((btn, index) => (
          <a
            key={btn.label}
            href={btn.href}
            target={btn.external ? "_blank" : undefined}
            rel={btn.external ? "noopener noreferrer" : undefined}
            className={cn(
              "group flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl",
              btn.color
            )}
            aria-label={btn.label}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <btn.icon className="h-5 w-5" />
            <span className="pointer-events-none absolute right-14 rounded-lg bg-black-brand px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
              {btn.label}
            </span>
          </a>
        ))}
      </div>

      {/* Scroll to Top */}
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed right-4 bottom-[calc(4rem+12rem)] z-40 flex h-10 w-10 items-center justify-center rounded-full glass shadow-lg transition-all duration-300 hover:scale-110",
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        )}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
