"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { stats } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const numericPart = value.replace(/[^0-9]/g, "");
  const suffix = value.replace(/[0-9]/g, "");

  return (
    <span ref={ref} className="tabular-nums">
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {numericPart}
          {suffix}
        </motion.span>
      ) : (
        "0"
      )}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative border-y border-[var(--card-border)] bg-[var(--muted)]/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-12 md:grid-cols-4 md:gap-8 md:py-16">
        {stats.map((stat, index) => (
          <FadeInView key={stat.label} delay={index * 0.1}>
            <div className="group text-center">
              <p className="font-[family-name:var(--font-poppins)] text-3xl font-bold gradient-cmyk-text md:text-4xl lg:text-5xl">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-2 text-sm font-medium text-[var(--muted-foreground)] md:text-base">
                {stat.label}
              </p>
            </div>
          </FadeInView>
        ))}
      </div>
    </section>
  );
}
