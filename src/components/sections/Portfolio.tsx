"use client";

import { useState } from "react";
import { ArrowRightLeft, Eye } from "lucide-react";
import { portfolioItems } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const categories = ["All", ...new Set(portfolioItems.map((item) => item.category))];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="Our Work"
            title="Portfolio Gallery"
            description="Browse our latest projects — from corporate branding to wedding stationery."
          />
        </FadeInView>

        {/* Category Filters */}
        <FadeInView delay={0.1}>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                  activeCategory === cat
                    ? "gradient-cmyk text-white shadow-lg"
                    : "glass hover:bg-white/20"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeInView>

        {/* Pinterest-style Grid */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {filtered.map((item, index) => (
            <FadeInView key={`${item.title}-${index}`} delay={index * 0.05}>
              <div
                className="portfolio-card group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={cn(
                    "flex items-center justify-center bg-gradient-to-br from-cyan-brand/15 via-magenta-brand/10 to-yellow-brand/15 transition-all duration-500",
                    index % 3 === 0 ? "h-64" : index % 3 === 1 ? "h-48" : "h-56"
                  )}
                >
                  <div className="flex items-center gap-4 text-5xl">
                    <span
                      className={cn(
                        "transition-all duration-500",
                        hoveredIndex === index && "scale-75 opacity-50"
                      )}
                    >
                      {item.before}
                    </span>
                    {hoveredIndex === index && (
                      <ArrowRightLeft className="h-6 w-6 text-cyan-brand animate-pulse" />
                    )}
                    <span
                      className={cn(
                        "transition-all duration-500",
                        hoveredIndex === index ? "scale-110" : "scale-75 opacity-50"
                      )}
                    >
                      {item.after}
                    </span>
                  </div>
                </div>

                <div className="portfolio-overlay absolute inset-0 flex flex-col items-center justify-center bg-black-brand/60 backdrop-blur-sm">
                  <Eye className="mb-2 h-8 w-8 text-white" />
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <span className="mt-1 rounded-full bg-white/20 px-3 py-0.5 text-xs text-white">
                    {item.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black-brand/80 to-transparent p-4 group-hover:opacity-0 transition-opacity">
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-white/70">{item.category}</p>
                </div>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
