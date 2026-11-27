"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skills, skillUrls } from "@/config/portfolio";
import { TechIcon } from "@/lib/tech-icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { staggerContainer, staggerRow, viewportOnce } from "@/lib/motion";

export function Skills() {
  return (
    <section id="skills" className="section-padding relative border-b border-[var(--border-subtle)]">
      <div className="container-wide">
        <SectionHeading
          number="02"
          label="Scene 03 / Technical World"
          title="Stack & Documentation"
          description="A curated technical inventory. Select any node to inspect its official documentation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {skills.categories.map((category, catIdx) => (
            <div key={category.name} className="space-y-4">
              <div className="flex items-baseline justify-between pb-3 border-b border-[var(--border-subtle)]">
                <h3 className="font-heading font-semibold text-lg text-foreground tracking-tight">
                  {category.name}
                </h3>
                <span className="font-mono text-[11px] text-[var(--accent-light)] font-semibold">
                  0{catIdx + 1}
                </span>
              </div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="space-y-2"
              >
                {category.items.map((item) => {
                  const destinationUrl = item.url || skillUrls[item.name] || "https://github.com";

                  return (
                    <motion.a
                      key={item.name}
                      href={destinationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variants={staggerRow}
                      className="skill-index-item group"
                      title={`Visit official documentation for ${item.name}`}
                      aria-label={`${item.name} (opens official website in new tab)`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-6 h-6 flex items-center justify-center text-muted group-hover:text-[var(--accent-light)] group-hover:rotate-6 transition-all duration-200 flex-shrink-0">
                          <TechIcon name={item.icon} className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-[15px] font-medium text-foreground tracking-tight truncate">
                          {item.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted group-hover:text-[var(--accent-light)] transition-colors">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 hidden sm:inline">
                          Docs
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                      </div>
                    </motion.a>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
