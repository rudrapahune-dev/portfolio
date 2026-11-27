"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Github, Linkedin, ArrowUpRight, Command } from "lucide-react";
import { navItems } from "@/config/portfolio";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/providers/theme-provider";
import { editorialEase } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
      }
      if (!window.location.hash) {
        window.scrollTo(0, 0);
        setActiveSection("home");
      }
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 100 && !window.location.hash) {
        setActiveSection("home");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-120px 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  const triggerCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", ctrlKey: true, metaKey: true, bubbles: true })
    );
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: editorialEase }}
        className={cn(
          "fixed top-0 left-0 right-0 z-[90] transition-all duration-300",
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-[var(--border-subtle)] py-3"
            : "bg-transparent py-5"
        )}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            <button
              onClick={() => scrollTo("#home")}
              className="flex items-baseline gap-2 group text-left cursor-pointer select-none"
              aria-label="Rudra Pahune Home"
            >
              <span className="font-heading font-bold text-xl tracking-[-0.04em] text-foreground transition-opacity group-hover:opacity-75">
                rp<span className="text-[var(--accent-light)]">.</span>
              </span>
              <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                / 2026
              </span>
            </button>

            <div className="hidden md:flex items-center gap-7 lg:gap-9 font-sans text-[13px] tracking-wide">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <button
                    key={item.href}
                    onClick={() => scrollTo(item.href)}
                    className={cn(
                      "relative py-1.5 transition-colors duration-200 cursor-pointer",
                      isActive
                        ? "text-foreground font-semibold"
                        : "text-muted hover:text-foreground font-normal"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[var(--accent-light)]"
                        transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button
                onClick={triggerCommandPalette}
                className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border-subtle)] bg-surface text-muted hover:text-foreground hover:border-[var(--accent-light)] transition-colors font-mono text-[11px] cursor-pointer"
                title="Open Command Palette (Ctrl/Cmd + K)"
                aria-label="Open Command Palette"
              >
                <Command className="w-3 h-3" />
                <span>K</span>
              </button>

              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hidden sm:inline-flex p-2 text-muted hover:text-foreground transition-colors"
                title="GitHub @rudrapahune-dev"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hidden sm:inline-flex p-2 text-muted hover:text-foreground transition-colors"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <button
                onClick={toggleTheme}
                className="p-2 text-muted hover:text-foreground transition-colors cursor-pointer"
                aria-label="Toggle theme"
                title="Toggle Dark / Light Theme"
              >
                {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => scrollTo("#contact")}
                className="hidden xs:inline-flex items-center gap-1.5 px-4 py-2 bg-foreground text-background font-mono text-[11px] font-medium uppercase tracking-[0.12em] border border-foreground hover:bg-[#5F2E1B] hover:border-[#5F2E1B] hover:text-white transition-colors cursor-pointer"
              >
                <span>Inquire</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-foreground hover:opacity-75 transition-opacity cursor-pointer"
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] md:hidden"
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: editorialEase }}
              className="absolute right-0 top-0 bottom-0 w-[84%] max-w-sm bg-background border-l border-[var(--border-subtle)] p-6 pt-24 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-light)] pb-3 border-b border-[var(--border-subtle)]">
                  Index
                </p>
                <div className="flex flex-col space-y-4 font-heading font-bold text-2xl tracking-tight">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.href.replace("#", "");
                    return (
                      <button
                        key={item.href}
                        onClick={() => scrollTo(item.href)}
                        className={cn(
                          "text-left flex items-baseline gap-3 py-1 transition-colors cursor-pointer",
                          isActive ? "text-foreground" : "text-muted hover:text-foreground"
                        )}
                      >
                        <span className="font-mono text-xs font-normal text-[var(--accent-light)]">
                          0{idx + 1}
                        </span>
                        <span className={isActive ? "underline decoration-1 underline-offset-4" : ""}>
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-[var(--border-subtle)]">
                <button
                  onClick={() => scrollTo("#contact")}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-foreground text-background hover:bg-[#5F2E1B] hover:text-white transition-colors font-mono text-xs uppercase tracking-[0.15em] cursor-pointer"
                >
                  <span>Start a Conversation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-between pt-2 text-xs font-mono text-muted">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    GitHub
                  </a>
                  <span>/</span>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                  <span>/</span>
                  <a
                    href="mailto:rudrapahune@gmail.com"
                    className="hover:text-foreground transition-colors"
                  >
                    Email
                  </a>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
