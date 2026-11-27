"use client";

import { motion } from "framer-motion";
import { timeline } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";

const typeLabels: Record<string, string> = {
  education: "Education",
  project: "Architecture",
  learning: "Research",
};

export function Timeline() {
  return (
    <section id="experience" className="section-padding relative border-b border-foreground/15">
      <div className="container-wide">
        <SectionHeading
          number="03"
          label="Chronology"
          title="Milestones & Growth"
          description="A structured timeline of computer science foundations, backend systems, and applied AI."
        />

        <div className="border-t border-foreground/15">
          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group border-b border-foreground/15 py-7 sm:py-9 transition-colors duration-200 hover:bg-surface px-3 -mx-3"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                {/* Year & Type */}
                <div className="md:col-span-3 flex md:flex-col items-baseline justify-between gap-2">
                  <span className="font-mono text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                    {item.year}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6D8196] font-semibold">
                    {typeLabels[item.type] || item.type}
                  </span>
                </div>

                {/* Title & Description */}
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-heading font-semibold text-xl sm:text-2xl text-foreground tracking-tight group-hover:translate-x-1 transition-transform duration-200">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-[15px] text-muted leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
