"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  Banknote,
  CheckCircle,
  FileText,
  Headphones,
  MessageSquare,
  Package,
  Printer,
  Search,
  Send,
  Truck,
} from "lucide-react";
import { workflowSteps } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";

const stepIcons = [
  MessageSquare,
  Search,
  FileText,
  CheckCircle,
  Banknote,
  Printer,
  Search,
  Package,
  Truck,
  Headphones,
];

export function Workflow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const progress = useTransform(scrollYProgress, [0.1, 0.8], ["0%", "100%"]);

  return (
    <section id="workflow" className="section-padding relative overflow-hidden">
      <div className="animated-gradient-bg absolute inset-0 opacity-50" />
      <div ref={containerRef} className="relative mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="How It Works"
            title="Our Workflow"
            description="A seamless 10-step process from enquiry to delivery — transparent, efficient, and customer-first."
          />
        </FadeInView>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block">
          <div className="relative mb-8 h-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full gradient-cmyk"
              style={{ width: progress }}
            />
          </div>

          <div className="grid grid-cols-5 gap-4 xl:grid-cols-10">
            {workflowSteps.map((step, index) => {
              const Icon = stepIcons[index] || MessageSquare;
              return (
                <FadeInView key={step.step} delay={index * 0.08}>
                  <div className="group flex flex-col items-center text-center">
                    <div className="relative mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full gradient-cmyk text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-black-brand text-xs font-bold text-white">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="mb-2 text-sm font-bold leading-tight">{step.title}</h3>
                    <ul className="space-y-0.5">
                      {step.details.map((detail) => (
                        <li
                          key={detail}
                          className="text-[11px] text-[var(--muted-foreground)]"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </FadeInView>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden">
          <div className="relative space-y-6 pl-8">
            <div className="absolute top-0 bottom-0 left-3 w-0.5 bg-gradient-to-b from-cyan-brand via-magenta-brand to-yellow-brand" />
            {workflowSteps.map((step, index) => {
              const Icon = stepIcons[index] || MessageSquare;
              return (
                <FadeInView key={step.step} delay={index * 0.05} direction="left">
                  <div className="relative flex gap-4">
                    <div className="absolute -left-8 flex h-7 w-7 items-center justify-center rounded-full gradient-cmyk text-xs font-bold text-white">
                      {step.step}
                    </div>
                    <div className="glass-card flex-1 rounded-xl p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Icon className="h-5 w-5 text-cyan-brand" />
                        <h3 className="font-bold">{step.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {step.details.map((detail) => (
                          <span
                            key={detail}
                            className="rounded-full bg-[var(--muted)] px-2.5 py-0.5 text-xs text-[var(--muted-foreground)]"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </FadeInView>
              );
            })}
          </div>
        </div>

        <FadeInView delay={0.3}>
          <div className="mt-12 text-center">
            <a
              href="#contact"
              className="btn-glow gradient-cmyk inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white"
            >
              <Send className="h-4 w-4" />
              Start Your Order Today
            </a>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
