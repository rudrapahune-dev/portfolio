"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { skills, skillUrls } from "@/config/portfolio";
import { TechIcon } from "@/lib/tech-icons";
import { SectionHeading } from "@/components/ui/section-heading";

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Skills() {
  return (
    <section id="skills" className="section-padding relative border-b border-foreground/15">
      <div className="container-wide">
        <SectionHeading
          number="05"
          label="Technical Matrix"
          title="Stack & Documentation"
          description="Select any technology to open its official specification and documentation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {skills.categories.map((category, catIdx) => (
            <div key={category.name} className="space-y-4">
              {/* Category Header */}
              <div className="flex items-baseline justify-between pb-3 border-b border-[#CBCBCB] dark:border-[#CBCBCB]/30">
                <h3 className="font-heading font-semibold text-lg text-foreground tracking-tight">
                  {category.name}
                </h3>
                <span className="font-mono text-[11px] text-[#6D8196] font-semibold">
                  0{catIdx + 1}
                </span>
              </div>

              {/* Interactive Index Items */}
              <motion.div
                variants={listVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-20px" }}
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
                      variants={itemVariants}
                      className="skill-index-item group"
                      title={`Visit official documentation for ${item.name}`}
                      aria-label={`${item.name} (opens official website in new tab)`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-6 h-6 flex items-center justify-center text-muted group-hover:text-[#6D8196] group-hover:rotate-6 transition-all duration-200 flex-shrink-0">
                          <TechIcon name={item.icon} className="w-4 h-4" />
                        </div>
                        <span className="font-sans text-[15px] font-medium text-foreground tracking-tight truncate">
                          {item.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted group-hover:text-[#6D8196] transition-colors">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 hidden sm:inline font-semibold">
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
