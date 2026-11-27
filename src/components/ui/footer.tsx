"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navItems } from "@/config/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-background text-foreground pt-16 pb-12 px-5 sm:px-8 lg:px-12 relative font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Signature Architectural Wordmark with Clip-Path Reveal */}
        <div className="pb-10 border-b border-foreground/15 overflow-hidden">
          <motion.h2
            initial={{ clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0 }}
            whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="text-[12vw] sm:text-[10.5vw] font-heading font-bold tracking-[-0.045em] leading-[0.88] text-foreground select-none uppercase pointer-events-none"
          >
            Rudra Pahune
          </motion.h2>
        </div>

        {/* Footer Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-b border-foreground/15 text-sm">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-bold text-lg text-foreground tracking-tight">
                rp.
              </span>
              <span className="font-mono text-[11px] text-muted uppercase tracking-widest">
                / Portfolio 2026
              </span>
            </div>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              AI &amp; Data Science engineering student at YCCE Nagpur. Designing scalable backend architectures and applied AI systems.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Index
            </h4>
            <div className="grid grid-cols-2 gap-2.5 text-sm text-foreground/80">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left hover:text-foreground link-underline w-fit transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-foreground/20 hover:bg-foreground hover:text-background transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-foreground/20 hover:bg-foreground hover:text-background transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:rudrapahune@gmail.com"
                className="p-2.5 border border-foreground/20 hover:bg-foreground hover:text-background transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-muted">
          <p>© {currentYear} Rudra Pahune. Engineered with Next.js &amp; TypeScript.</p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-foreground hover:opacity-70 transition-opacity cursor-pointer uppercase tracking-widest"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
