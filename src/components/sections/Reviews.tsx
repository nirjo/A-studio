"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { reviews } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Reviews() {
  return (
    <section id="reviews" className="section-padding relative bg-[var(--muted)]/30 overflow-hidden">
      <div className="ink-splash top-[20%] right-[5%] h-72 w-72 bg-magenta-brand/15" />
      <div className="mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="Testimonials"
            title="Customer Reviews"
            description="Don't just take our word for it — hear from businesses and individuals who trust Aiel Studio."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {reviews.map((review, index) => (
            <FadeInView key={review.name} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card relative rounded-2xl p-6 md:p-8"
              >
                <Quote className="absolute top-6 right-6 h-8 w-8 text-cyan-brand/20" />

                <div className="mb-4 flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="star-animate h-5 w-5 fill-yellow-brand text-yellow-brand"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>

                <p className="mb-6 text-base leading-relaxed text-[var(--muted-foreground)]">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold">{review.name}</p>
                    <p className="text-sm text-[var(--muted-foreground)]">{review.company}</p>
                  </div>
                  <span className="rounded-full bg-cyan-brand/10 px-3 py-1 text-xs font-medium text-cyan-brand">
                    {review.source}
                  </span>
                </div>
              </motion.div>
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}
