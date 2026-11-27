"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { navItems } from "@/config/portfolio";
import { clipRevealUp, viewportOnce } from "@/lib/motion";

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
    <footer className="bg-[#141413] text-[#F4F2ED] pt-16 pb-12 px-5 sm:px-8 lg:px-12 relative font-sans border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto">
        <div className="pb-10 border-b border-white/10 overflow-hidden">
          <motion.h2
            variants={clipRevealUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-[12vw] sm:text-[10.5vw] font-heading font-bold tracking-[-0.045em] leading-[0.88] text-[#FFFFFF] select-none uppercase pointer-events-none"
          >
            Rudra Pahune
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 py-10 border-b border-white/10 text-sm">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-bold text-lg text-[#FFFFFF] tracking-tight">
                rp<span className="text-[#B86B4B]">.</span>
              </span>
              <span className="font-mono text-[11px] text-[#A5A5A5] uppercase tracking-widest">
                / Portfolio 2026
              </span>
            </div>
            <p className="text-sm text-[#A5A5A5] max-w-sm leading-relaxed">
              AI &amp; Data Science engineering student at YCCE Nagpur. Designing scalable backend architectures and applied AI systems.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
              Index
            </h4>
            <div className="grid grid-cols-2 gap-2.5 text-sm text-[#F4F2ED]/85">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left hover:text-white link-underline w-fit transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/15 bg-[#020403] text-[#F4F2ED] hover:bg-[#5F2E1B] hover:border-[#5F2E1B] hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 border border-white/15 bg-[#020403] text-[#F4F2ED] hover:bg-[#5F2E1B] hover:border-[#5F2E1B] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:rudrapahune@gmail.com"
                className="p-2.5 border border-white/15 bg-[#020403] text-[#F4F2ED] hover:bg-[#5F2E1B] hover:border-[#5F2E1B] hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#A5A5A5]">
          <p>© {currentYear} Rudra Pahune. Engineered with Next.js &amp; TypeScript.</p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[#F4F2ED] hover:text-white transition-colors cursor-pointer uppercase tracking-widest"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
