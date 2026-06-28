"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { products } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Products() {
  return (
    <section id="products" className="section-padding relative bg-[var(--muted)]/30">
      <div className="mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="Our Catalog"
            title="Product Categories"
            description="Explore our wide range of customizable products. Low MOQ, competitive pricing, premium quality."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product, index) => (
            <FadeInView key={product.name} delay={index * 0.04}>
              <div className="group glass-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-cyan-brand/10 via-magenta-brand/5 to-yellow-brand/10">
                  <span className="text-6xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                    {product.image}
                  </span>
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-white/80 px-2 py-1 text-xs font-medium text-black-brand backdrop-blur-sm dark:bg-black-brand/80 dark:text-white">
                    <Sparkles className="h-3 w-3 text-yellow-brand" />
                    Custom
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="font-[family-name:var(--font-poppins)] text-lg font-bold">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-[var(--muted-foreground)]">
                    <span>
                      MOQ: <strong className="text-[var(--foreground)]">{product.moq}</strong>
                    </span>
                    <span>
                      From{" "}
                      <strong className="gradient-cmyk-text text-base">{product.price}</strong>
                    </span>
                  </div>
                  <Link
                    href="#contact"
                    className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-black-brand py-3 text-sm font-semibold text-white transition-all hover:bg-cyan-brand dark:bg-white dark:text-black-brand dark:hover:bg-cyan-brand dark:hover:text-white"
                  >
                    Order Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
