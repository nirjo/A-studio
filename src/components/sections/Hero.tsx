"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { FloatingProducts } from "@/components/hero/FloatingProducts";
import { ParticleBackground } from "@/components/hero/ParticleBackground";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="animated-gradient-bg absolute inset-0" />
      <ParticleBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-2 text-sm">
            <span className="gradient-cmyk h-2 w-2 rounded-full" />
            <span className="font-medium">{`Bring Your Ideas to Life`}</span>
          </div>

          <h1 className="font-[family-name:var(--font-poppins)] text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            PRINT{" "}
            <span className="gradient-text">WITHOUT</span>
            <br />
            LIMITS.
          </h1>

          <p className="font-[family-name:var(--font-manrope)] text-xl font-semibold text-[var(--muted-foreground)] md:text-2xl">
            Premium Custom Printing for Businesses, Events & Individuals.
          </p>

          <p className="max-w-lg text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg">
            From one custom T-shirt to thousands of corporate promotional products,
            Aiel Design & Printing Studio delivers premium quality printing with fast
            turnaround.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="btn-glow gradient-cmyk inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white shadow-lg"
            >
              Start Your Order
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#products"
              className="btn-glow glass inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold transition-colors hover:bg-white/20"
            >
              Browse Products
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-yellow-brand text-yellow-brand"
                />
              ))}
            </div>
            <div className="h-4 w-px bg-[var(--muted-foreground)]/30" />
            <p className="text-sm text-[var(--muted-foreground)]">
              <span className="font-semibold text-[var(--foreground)]">
                Trusted by Businesses
              </span>
              {" · "}
              5000+ Orders Completed
            </p>
          </div>
        </motion.div>

        {/* Right Content - 3D Scene */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <FloatingProducts />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-[var(--muted-foreground)]/30 p-1">
          <div className="h-2 w-1 rounded-full bg-cyan-brand" />
        </div>
      </motion.div>
    </section>
  );
}
