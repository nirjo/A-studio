"use client";

import {
  Clock,
  Leaf,
  Palette,
  Printer,
  ShoppingBag,
  Sparkles,
  Tag,
  Users,
} from "lucide-react";
import { whyChooseUs } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = [Printer, Leaf, Clock, Tag, ShoppingBag, Palette, Sparkles, Users];

export function WhyChooseUs() {
  return (
    <section className="section-padding relative bg-[var(--muted)]/30">
      <div className="mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="Why Aiel"
            title="Why Choose Us"
            description="We combine premium technology, eco-conscious practices, and customer-first service to deliver printing that exceeds expectations."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index] || Sparkles;
            return (
              <FadeInView key={item.title} delay={index * 0.08}>
                <div className="group glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl gradient-cmyk text-white transition-transform group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 font-[family-name:var(--font-poppins)] text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
