"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Terminal } from "lucide-react";
import { personalInfo } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { editorialEase } from "@/lib/motion";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [canTilt, setCanTilt] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 24 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    setCanTilt(mq.matches && !reduced.matches);

    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3200);

    return () => clearInterval(roleTimer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-14 md:pt-36 md:pb-20 overflow-hidden"
    >
      {/* Atmospheric Architectural Backdrop Layer (subtle depth, masked) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08] bg-cover bg-center mix-blend-luminosity"
          style={{
            backgroundImage: "url('/images/hero-monochrome.jpg')",
            maskImage: "radial-gradient(ellipse 75% 65% at 72% 42%, black 15%, transparent 80%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 65% at 72% 42%, black 15%, transparent 80%)",
          }}
        />
        <div
          className="absolute -top-24 right-[-10%] w-[580px] h-[580px] rounded-full opacity-25 dark:opacity-45 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(26,35,36,0.9) 0%, rgba(95,46,27,0.22) 55%, transparent 75%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: editorialEase }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[var(--border-subtle)] font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#5F2E1B] ring-2 ring-[#5F2E1B]/30 animate-pulse-subtle" />
            <span className="text-foreground font-medium">{siteConfig.status.message}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">21.1458° N, 79.0882° E</span>
            <span>Nagpur, IN — B.Tech AI &amp; DS</span>
          </div>
        </motion.div>

        {/* Asymmetric Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 md:pt-14 items-center">
          {/* Left Column (7 cols): Kinetic Typography & Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div className="select-none space-y-1">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ clipPath: "inset(0 0 100% 0)", y: 28, opacity: 0 }}
                  animate={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, ease: editorialEase }}
                  className="font-heading font-bold text-[clamp(3.3rem,9vw,7.2rem)] leading-[0.88] tracking-[-0.045em] text-foreground dark:text-white uppercase"
                >
                  Rudra
                </motion.h1>
              </div>
              <div className="overflow-hidden flex items-baseline gap-4 sm:gap-6">
                <motion.span
                  initial={{ clipPath: "inset(0 0 100% 0)", y: 28, opacity: 0 }}
                  animate={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.12, ease: editorialEase }}
                  className="font-heading font-light text-[clamp(3.3rem,9vw,7.2rem)] leading-[0.88] tracking-[-0.04em] text-muted uppercase block"
                >
                  Pahune
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.35, ease: editorialEase }}
                  className="hidden sm:block h-px flex-1 bg-[#5F2E1B] origin-left self-center"
                />
              </div>
            </div>

            {/* Dynamic Role Readout */}
            <motion.div
              initial={{ opacity: 0, filter: "blur(6px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.65, delay: 0.28, ease: editorialEase }}
              className="flex flex-wrap items-center gap-2.5 font-mono text-xs sm:text-sm uppercase tracking-[0.14em]"
            >
              <span className="text-[var(--accent-light)] font-semibold">Focus /</span>
              <div className="relative inline-block h-6 overflow-hidden min-w-[230px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.28, ease: editorialEase }}
                    className="absolute left-0 top-0 text-foreground font-semibold"
                  >
                    {personalInfo.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Bio Narrative */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: editorialEase }}
              className="font-sans text-base sm:text-lg text-foreground/85 max-w-xl leading-[1.68]"
            >
              {personalInfo.shortBio} Designing resilient backend architectures, investigating autonomous AI agents, and building full-stack systems from first principles.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: editorialEase }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="arch-btn-primary cursor-pointer"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo("contact")}
                className="arch-btn-secondary cursor-pointer"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              {siteConfig.resume.available ? (
                <a
                  href={siteConfig.resume.url}
                  download
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-foreground hover:text-[var(--accent-light)] transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              ) : (
                <span
                  title="Resume PDF will be made available upon update."
                  aria-disabled="true"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.12em] text-muted/70 cursor-not-allowed select-none"
                >
                  <FileText className="w-3.5 h-3.5 opacity-60" />
                  <span>Resume [Soon]</span>
                </span>
              )}
            </motion.div>

            {/* Restrained Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="pt-2 flex flex-wrap items-center gap-6 font-mono text-[11px] text-muted"
            >
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-foreground transition-colors inline-flex items-center gap-1"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-foreground transition-colors inline-flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <span className="hidden sm:inline-flex items-center gap-1.5">
                <Terminal className="w-3 h-3 text-[var(--accent-light)]" />
                <span>Press Ctrl+K for Command Shell</span>
              </span>
            </motion.div>
          </div>

          {/* Right Column (5 cols): 3D Perspective Portrait Stage */}
          <div className="lg:col-span-5 perspective-stage">
            <motion.div
              ref={frameRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0 }}
              animate={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
              transition={{ duration: 0.95, delay: 0.2, ease: editorialEase }}
              style={canTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
              className="relative bg-surface border border-[var(--border-subtle)] p-2.5 sm:p-3 shadow-2xl"
            >
              {/* Subtle corner architectural warm accents */}
              <span className="pointer-events-none absolute -top-px -left-px w-4 h-4 border-t border-l border-[#5F2E1B]" />
              <span className="pointer-events-none absolute -bottom-px -right-px w-4 h-4 border-b border-r border-[#5F2E1B]" />

              <div className="relative aspect-[4/4.4] sm:aspect-[4/4.2] overflow-hidden bg-[#141413]">
                <Image
                  src="/images/rudra-pahune.jpg"
                  alt="Rudra Pahune — AI and Data Science Engineering Student and Software Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[50%_28%] grayscale-[22%] contrast-[1.06] transition-transform duration-700 hover:scale-[1.02]"
                />
                {/* Warm dark cinematic vignette */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#020403]/95 via-[#020403]/50 to-transparent pointer-events-none" />

                {/* Layered 3D Floating Caption */}
                <div
                  className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F4F2ED] font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase"
                  style={canTilt ? { transform: "translateZ(22px)" } : undefined}
                >
                  <div>
                    <span className="block text-[#A5A5A5] text-[9px]">Discipline</span>
                    <span className="font-semibold text-white">Systems &amp; Applied AI</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[#A5A5A5] text-[9px]">Institution</span>
                    <span className="font-semibold text-white">YCCE / Class of 2029</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2.5 px-1 font-mono text-[10px] text-muted uppercase tracking-[0.15em]">
                <span>Fig. 01 — Rudra Pahune</span>
                <span className="text-[var(--accent-light)]">21.14°N 79.08°E</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: editorialEase }}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full mt-14 md:mt-20"
      >
        <div className="w-full h-px bg-[var(--border-subtle)] origin-left" />
      </motion.div>
    </section>
  );
}
