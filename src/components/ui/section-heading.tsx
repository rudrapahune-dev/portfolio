"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { clipRevealUp, blurToSharp, hairlineDraw, editorialEase, viewportOnce } from "@/lib/motion";

interface SectionHeadingProps {
  label?: string;
  number?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  number,
  title,
  description,
  className,
}: SectionHeadingProps) {
  const displayLabel = number ? `${number} / ${label || "INDEX"}` : label;

  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5">
        <div className="overflow-hidden">
          {displayLabel && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.45, ease: editorialEase }}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[var(--accent-light)] font-medium block mb-2.5"
            >
              {displayLabel}
            </motion.span>
          )}
          <motion.h2
            variants={clipRevealUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.85rem] tracking-[-0.035em] leading-[1.03] text-foreground"
          >
            {title}
          </motion.h2>
        </div>

        {description && (
          <motion.p
            variants={blurToSharp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-muted text-sm sm:text-[15px] max-w-md font-sans leading-relaxed md:text-right"
          >
            {description}
          </motion.p>
        )}
      </div>

      <motion.div
        variants={hairlineDraw}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="w-full h-px bg-[var(--border-subtle)] origin-left"
      />
    </div>
  );
}
