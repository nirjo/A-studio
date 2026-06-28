"use client";

import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { brand } from "@/lib/constants";
import { FadeInView } from "@/components/animations/FadeInView";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="section-padding relative bg-[var(--muted)]/30">
      <div className="mx-auto max-w-7xl">
        <FadeInView>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Contact Us"
            description="Ready to start your project? Reach out for a free quote — we respond within 2 hours."
          />
        </FadeInView>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Info */}
          <FadeInView direction="left">
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="mb-6 font-[family-name:var(--font-poppins)] text-xl font-bold">
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <a
                    href={`tel:${brand.phone}`}
                    className="flex items-center gap-4 transition-colors hover:text-cyan-brand"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-brand/10">
                      <Phone className="h-5 w-5 text-cyan-brand" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)]">Phone</p>
                      <p className="font-semibold">{brand.phone}</p>
                    </div>
                  </a>
                  <a
                    href={`https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 transition-colors hover:text-cyan-brand"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10">
                      <Phone className="h-5 w-5 text-green-500" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)]">WhatsApp</p>
                      <p className="font-semibold">{brand.whatsapp}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${brand.email}`}
                    className="flex items-center gap-4 transition-colors hover:text-cyan-brand"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-magenta-brand/10">
                      <Mail className="h-5 w-5 text-magenta-brand" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)]">Email</p>
                      <p className="font-semibold">{brand.email}</p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-brand/10">
                      <Clock className="h-5 w-5 text-yellow-brand" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)]">Working Hours</p>
                      <p className="font-semibold">{brand.hours.weekdays}</p>
                      <p className="text-sm text-[var(--muted-foreground)]">{brand.hours.sunday}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-brand/10">
                      <MapPin className="h-5 w-5 text-cyan-brand" />
                    </div>
                    <div>
                      <p className="text-sm text-[var(--muted-foreground)]">Address</p>
                      <p className="font-semibold">{brand.address}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="glass-card overflow-hidden rounded-2xl">
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-cyan-brand/10 to-magenta-brand/10">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-2 h-8 w-8 text-cyan-brand" />
                    <p className="text-sm text-[var(--muted-foreground)]">
                      Google Maps integration ready
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Add your Google Maps embed URL
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInView>

          {/* Enquiry Form */}
          <FadeInView direction="right" delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 md:p-8">
              <h3 className="mb-6 font-[family-name:var(--font-poppins)] text-xl font-bold">
                Quick Enquiry
              </h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition-all focus:border-cyan-brand focus:ring-2 focus:ring-cyan-brand/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition-all focus:border-cyan-brand focus:ring-2 focus:ring-cyan-brand/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Email</label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition-all focus:border-cyan-brand focus:ring-2 focus:ring-cyan-brand/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Product / Service</label>
                  <select className="w-full rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition-all focus:border-cyan-brand focus:ring-2 focus:ring-cyan-brand/20">
                    <option>T-Shirt Printing</option>
                    <option>DTF Printing</option>
                    <option>Business Cards</option>
                    <option>Corporate Gifts</option>
                    <option>Packaging</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your project — quantity, design, deadline..."
                    className="w-full resize-none rounded-xl border border-[var(--card-border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition-all focus:border-cyan-brand focus:ring-2 focus:ring-cyan-brand/20"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-glow gradient-cmyk flex w-full items-center justify-center gap-2 rounded-xl py-4 text-sm font-semibold text-white"
                >
                  {submitted ? (
                    "Message Sent! ✓"
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Enquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
