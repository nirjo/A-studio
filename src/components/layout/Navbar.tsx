"use client";

import { motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { brand, navLinks, products, services } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-all duration-300",
        scrolled ? "glass shadow-lg py-2" : "bg-transparent py-4"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="#home" className="flex items-center gap-3">
          <Image
            src="/logo1.png"
            alt={brand.name}
            width={48}
            height={48}
            className="rounded-full"
          />
          <div className="hidden sm:block">
            <p className="font-[family-name:var(--font-poppins)] text-sm font-bold leading-tight">
              Aiel Studio
            </p>
            <p className="text-[10px] text-[var(--muted-foreground)]">{brand.tagline}</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-cyan-brand"
              onMouseEnter={() => {
                if (link.label === "Services") setMegaOpen("services");
                else if (link.label === "Products") setMegaOpen("products");
                else setMegaOpen(null);
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            className="hidden rounded-lg p-2 transition-colors hover:bg-white/10 md:flex"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-lg p-2 transition-colors hover:bg-white/10"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-brand" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          )}

          <Link
            href="#contact"
            className="hidden rounded-full gradient-cmyk px-5 py-2.5 text-sm font-semibold text-white sm:inline-flex"
          >
            Get Quote
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mega Menu */}
      {megaOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="glass absolute top-full right-0 left-0 hidden border-t border-[var(--glass-border)] lg:block"
          onMouseLeave={() => setMegaOpen(null)}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-4 gap-4 px-6 py-6">
            {(megaOpen === "services"
              ? services.slice(0, 12).map((s) => s.name)
              : products.slice(0, 12).map((p) => p.name)
            ).map((name) => (
              <Link
                key={name}
                href={megaOpen === "services" ? "#services" : "#products"}
                className="rounded-lg px-3 py-2 text-sm transition-colors hover:bg-white/10 hover:text-cyan-brand"
                onClick={() => setMegaOpen(null)}
              >
                {name}
              </Link>
            ))}
          </div>
        </motion.div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="glass border-t border-[var(--glass-border)] lg:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-white/10"
              >
                {link.label}
                <ChevronDown className="h-4 w-4 -rotate-90 text-[var(--muted-foreground)]" />
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full gradient-cmyk py-3 text-center text-sm font-semibold text-white"
            >
              Get Quote
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
