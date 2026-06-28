"use client";

import { motion } from "framer-motion";
import { floatingProducts } from "@/lib/constants";

export function FloatingProducts() {
  return (
    <div className="relative h-[400px] w-full lg:h-[550px]">
      {/* CMYK Splash Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="relative h-48 w-48 md:h-64 md:w-64"
        >
          <div className="absolute inset-0 rounded-full bg-cyan-brand/30 blur-2xl" />
          <div className="absolute inset-4 rounded-full bg-magenta-brand/25 blur-xl" />
          <div className="absolute inset-8 rounded-full bg-yellow-brand/30 blur-lg" />
          <div className="absolute inset-12 flex items-center justify-center rounded-full glass">
            <span className="font-[family-name:var(--font-poppins)] text-sm font-bold gradient-cmyk-text md:text-base">
              CMYK
            </span>
          </div>
        </motion.div>
      </div>

      {/* Floating Products */}
      {floatingProducts.map((product, index) => (
        <motion.div
          key={product.label}
          className="absolute"
          style={{
            left: product.x,
            top: product.y,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: product.scale,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { delay: 0.3 + index * 0.08, duration: 0.5 },
            scale: { delay: 0.3 + index * 0.08, duration: 0.5 },
            y: {
              delay: product.delay,
              duration: 3 + index * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <div className="group glass-card flex flex-col items-center gap-1 rounded-2xl px-3 py-2 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:px-4 md:py-3">
            <span className="text-2xl md:text-3xl drop-shadow-md">{product.emoji}</span>
            <span className="text-[10px] font-medium text-[var(--muted-foreground)] opacity-0 transition-opacity group-hover:opacity-100 md:text-xs">
              {product.label}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
