"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { personalInfo, buildingAndExploring } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { blurToSharp, editorialEase, viewportOnce } from "@/lib/motion";

export function About() {
  const paragraphs = personalInfo.fullBio.split("\n\n");

  return (
    <section id="about" className="section-padding relative border-b border-[var(--border-subtle)] overflow-hidden">
      <div className="container-wide relative z-10">
        <SectionHeading
          number="04"
          label="Scene 04 / Authentic Identity"
          title="About & Engineering Focus"
          description="AI & Data Science engineering student at YCCE Nagpur — learning through building real software."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (4 cols): Education & Active Focus Spec Sheet */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, ease: editorialEase }}
            className="lg:col-span-4 space-y-8"
          >
            {/* Atmospheric Dark Teal / Charcoal Spec Block */}
            <div className="p-6 bg-surface-secondary border border-[var(--border-subtle)] relative space-y-4">
              <span className="pointer-events-none absolute top-0 left-0 w-full h-[2px] bg-[#5F2E1B]" />
              <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <span className="flex items-center gap-2 text-foreground font-medium">
                  <GraduationCap className="w-4 h-4 text-[var(--accent-light)]" />
                  Education
                </span>
                <span>2025 — {personalInfo.education.expectedGraduation}</span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading font-bold text-lg text-foreground leading-snug">
                  {personalInfo.education.degree}
                </h3>
                <p className="text-sm text-muted">
                  {personalInfo.education.institution}
                </p>
                <p className="font-mono text-[11px] text-muted/80 pt-1">
                  {personalInfo.education.location}
                </p>
              </div>
            </div>

            {/* Active Focus Tracks */}
            <div className="space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted block border-b border-[var(--border-subtle)] pb-2.5">
                Current Focus Tracks
              </span>
              <div className="divide-y divide-[var(--border-subtle)]">
                {buildingAndExploring.slice(0, 4).map((item) => (
                  <div key={item.title} className="py-3 flex items-baseline justify-between gap-3">
                    <div>
                      <p className="font-heading font-semibold text-sm text-foreground">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted mt-0.5 line-clamp-1">
                        {item.tech.join(" • ")}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-light)] shrink-0">
                      [{item.status}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column (8 cols): Long-Form Bio & Core Principles */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-6 font-sans text-base sm:text-lg text-foreground/85 leading-[1.75]">
              {paragraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  variants={blurToSharp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  transition={{ delay: idx * 0.08 }}
                  className={idx === 0 ? "text-xl sm:text-2xl font-heading font-medium text-foreground leading-[1.45]" : ""}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <div className="pt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 bg-surface border border-[var(--border-subtle)]">
                <span className="font-mono text-[11px] text-[var(--accent-light)] font-semibold uppercase tracking-[0.16em] block mb-2">
                  01 / Backend First
                </span>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  Resilient Node.js &amp; Express APIs designed with clear transaction boundaries, idempotency, and predictable failure recovery.
                </p>
              </div>
              <div className="p-5 bg-surface border border-[var(--border-subtle)]">
                <span className="font-mono text-[11px] text-[var(--accent-light)] font-semibold uppercase tracking-[0.16em] block mb-2">
                  02 / Applied Intelligence
                </span>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  Structured LLM workflows, deterministic tool-use loops, and practical AI integration without over-engineered abstractions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
