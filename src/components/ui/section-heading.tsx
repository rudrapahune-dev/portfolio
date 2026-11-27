"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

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
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#6D8196] font-semibold block mb-2.5"
            >
              {displayLabel}
            </motion.span>
          )}
          <motion.h2
            initial={{ clipPath: "inset(0 0 100% 0)", y: 18, opacity: 0 }}
            whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] leading-[1.02] text-foreground"
          >
            {title}
          </motion.h2>
        </div>

        {description && (
          <motion.p
            initial={{ opacity: 0, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-muted text-sm sm:text-[15px] max-w-md font-sans leading-relaxed md:text-right"
          >
            {description}
          </motion.p>
        )}
      </div>

      {/* Animated Stone Hairline Rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full h-px bg-[#CBCBCB] dark:bg-[#CBCBCB]/30 origin-left"
      />
    </div>
  );
}
