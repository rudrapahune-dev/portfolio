"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { personalInfo, buildingAndExploring } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";

export function About() {
  const paragraphs = personalInfo.fullBio.split("\n\n");

  return (
    <section id="about" className="section-padding relative border-b border-foreground/15">
      <div className="container-wide">
        <SectionHeading
          number="02"
          label="Profile & Philosophy"
          title="Engineering Mindset"
          description="Building reliable software systems by understanding computation from first principles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column (4 cols): Education & Active Focus Spec Sheet */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-8"
          >
            {/* Academic Spec Block (Ink-grounded dark surface) */}
            <div className="p-6 bg-[#4A4A4A] text-[#FFFFE3] border border-[#4A4A4A] dark:border-[#CBCBCB]/30 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#CBCBCB]/25 font-mono text-[11px] uppercase tracking-[0.16em] text-[#CBCBCB]">
                <span className="flex items-center gap-2 text-[#FFFFE3] font-medium">
                  <GraduationCap className="w-4 h-4 text-[#6D8196]" />
                  Education
                </span>
                <span>2025 — {personalInfo.education.expectedGraduation}</span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-heading font-bold text-lg text-[#FFFFE3] leading-snug">
                  {personalInfo.education.degree}
                </h3>
                <p className="text-sm text-[#CBCBCB]">
                  {personalInfo.education.institution}
                </p>
                <p className="font-mono text-[11px] text-[#CBCBCB]/80 pt-1">
                  {personalInfo.education.location}
                </p>
              </div>
            </div>

            {/* Consolidated Active Focus List (replaces redundant 6-card grid) */}
            <div className="space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted block border-b border-foreground/15 pb-2.5">
                Current Focus Tracks
              </span>
              <div className="divide-y divide-foreground/10">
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
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted shrink-0">
                      [{item.status}]
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column (8 cols): Editorial Long-Form Bio & Core Principles */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-6 font-sans text-base sm:text-lg text-foreground/85 leading-[1.75]">
              {paragraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, filter: "blur(4px)", y: 10 }}
                  whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={idx === 0 ? "text-xl sm:text-2xl font-heading font-medium text-foreground leading-[1.45]" : ""}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Minimal 2x2 Architectural Principles Strip */}
            <div className="pt-6 border-t border-[#CBCBCB] dark:border-[#CBCBCB]/25 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <span className="font-mono text-[11px] text-[#6D8196] font-semibold uppercase tracking-[0.16em] block mb-1.5">
                  01 / Backend First
                </span>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  Resilient Node.js &amp; Express APIs designed with clear transaction boundaries, idempotency, and predictable failure recovery.
                </p>
              </div>
              <div>
                <span className="font-mono text-[11px] text-[#6D8196] font-semibold uppercase tracking-[0.16em] block mb-1.5">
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
