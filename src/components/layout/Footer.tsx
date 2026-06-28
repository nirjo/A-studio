"use client";

import { Facebook, Instagram, Mail, Send, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { brand, footerLinks } from "@/lib/constants";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative border-t border-[var(--card-border)] bg-black-brand text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <Image
                src="/logo1.png"
                alt={brand.name}
                width={56}
                height={56}
                className="rounded-full"
              />
              <div>
                <p className="font-[family-name:var(--font-poppins)] font-bold">{brand.shortName}</p>
                <p className="text-sm text-white/60">{brand.tagline}</p>
              </div>
            </div>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-white/60">
              Premium custom printing for businesses, events, and individuals. From one
              T-shirt to thousands of corporate products — we bring your ideas to life.
            </p>
            <div className="flex gap-3">
              <a
                href={brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-cyan-brand"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-cyan-brand"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={brand.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-cyan-brand"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-cyan-brand"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-[family-name:var(--font-poppins)] font-bold">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link}>
                  <Link
                    href="#services"
                    className="text-sm text-white/60 transition-colors hover:text-cyan-brand"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-poppins)] font-bold">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link}>
                  <Link
                    href="#products"
                    className="text-sm text-white/60 transition-colors hover:text-cyan-brand"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-poppins)] font-bold">Company</h4>
            <ul className="mb-6 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-white/60 transition-colors hover:text-cyan-brand"
                  >
                    {link}
                  </Link>
                </li>
              ))}
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-white/60 transition-colors hover:text-cyan-brand"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <h4 className="mb-3 font-[family-name:var(--font-poppins)] text-sm font-bold">
              Newsletter
            </h4>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 rounded-lg bg-white/10 px-3 py-2 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-cyan-brand"
              />
              <button
                type="submit"
                className="flex h-10 w-10 items-center justify-center rounded-lg gradient-cmyk"
                aria-label="Subscribe"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs text-cyan-brand">Subscribed successfully!</p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-white/40">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-cyan-brand" />
              Cyan
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-magenta-brand" />
              Magenta
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-yellow-brand" />
              Yellow
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
