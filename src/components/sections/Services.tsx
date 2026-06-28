"use client";

import {
  Badge,
  Coffee,
  CreditCard,
  Flame,
  Frame,
  Gem,
  Gift,
  HardHat,
  Heart,
  Image,
  Layers,
  Link2,
  Mail,
  Package,
  Scroll,
  Shirt,
  Signpost,
  Sticker,
  Sun,
  Zap,
} from "lucide-react";
import { services } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  shirt: Shirt,
  flame: Flame,
  layers: Layers,
  sun: Sun,
  zap: Zap,
  gem: Gem,
  gift: Gift,
  frame: Frame,
  coffee: Coffee,
  "hard-hat": HardHat,
  sticker: Sticker,
  package: Package,
  "credit-card": CreditCard,
  heart: Heart,
  mail: Mail,
  badge: Badge,
  link: Link2,
  signpost: Signpost,
  scroll: Scroll,
  image: Image,
};

export function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="What We Do"
            title="Premium Printing Services"
            description="From DTF to laser engraving — we offer a complete range of custom printing solutions for every need."
          />
        </FadeInView>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Package;
            return (
              <FadeInView key={service.name} delay={index * 0.03}>
                <div className="group glass-card flex cursor-pointer flex-col items-center gap-3 rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-brand/20 via-magenta-brand/15 to-yellow-brand/20 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7 text-cyan-brand" />
                  </div>
                  <h3 className="text-sm font-semibold leading-tight">{service.name}</h3>
                </div>
              </FadeInView>
            );
          })}
        </div>
      </div>
    </section>
  );
}
