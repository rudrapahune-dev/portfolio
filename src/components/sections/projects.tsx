"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Github,
  ArrowUpRight,
  Layers,
  Terminal,
  Database,
  Check,
} from "lucide-react";
import { projects, type Project } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectModal } from "@/components/features/project-modal";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type PreviewView = "visual" | "room" | "architecture";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeView, setActiveView] = useState<PreviewView>("visual");
  const featured = projects.find((p) => p.featured) || projects[0];

  const stageRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 160, damping: 24 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 160, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section id="projects" className="section-padding relative border-b border-foreground/15">
      <div className="container-wide">
        <SectionHeading
          number="01"
          label="Selected Work"
          title="Featured Engineering"
          description="Production-grade architecture, full-stack AI pipelines, and interactive technical systems."
        />

        {/* Editorial Case Study Showcase: INTERVIA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column (7 cols): Interactive Visual Stage */}
          <div className="lg:col-span-7 perspective-stage space-y-4">
            <motion.div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
              whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative bg-surface border border-foreground/20 overflow-hidden"
            >
              {/* Top Interactive View Switcher Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[#CBCBCB] dark:border-[#CBCBCB]/25 bg-background/80 font-mono text-[11px]">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setActiveView("visual")}
                    className={cn(
                      "px-2.5 py-1 transition-colors cursor-pointer uppercase tracking-wider",
                      activeView === "visual"
                        ? "bg-[#6D8196] text-[#FFFFE3] font-medium"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    01 / Visual
                  </button>
                  <button
                    onClick={() => setActiveView("room")}
                    className={cn(
                      "px-2.5 py-1 transition-colors cursor-pointer uppercase tracking-wider",
                      activeView === "room"
                        ? "bg-[#6D8196] text-[#FFFFE3] font-medium"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    02 / Simulation Room
                  </button>
                  <button
                    onClick={() => setActiveView("architecture")}
                    className={cn(
                      "px-2.5 py-1 transition-colors cursor-pointer uppercase tracking-wider",
                      activeView === "architecture"
                        ? "bg-[#6D8196] text-[#FFFFE3] font-medium"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    03 / Stack Flow
                  </button>
                </div>

                <span className="hidden sm:inline text-[#6D8196] font-medium uppercase tracking-[0.15em]">
                  {featured.status}
                </span>
              </div>

              {/* Stage Viewport */}
              <div className="relative aspect-[16/10] bg-[#0e0e0e] overflow-hidden">
                {activeView === "visual" && (
                  <div className="w-full h-full flex flex-col group">
                    {/* Restrained Browser Window Bar */}
                    <div className="flex items-center justify-between px-3.5 py-2 bg-[#4A4A4A] border-b border-[#CBCBCB]/20 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#CBCBCB]/50" />
                        <span className="w-2 h-2 rounded-full bg-[#CBCBCB]/50" />
                        <span className="w-2 h-2 rounded-full bg-[#CBCBCB]/50" />
                      </div>
                      <span className="font-mono text-[10px] text-[#FFFFE3]/80 tracking-wider">
                        intervia.app — AI Interview Simulator
                      </span>
                      <span className="font-mono text-[9px] text-[#CBCBCB] uppercase tracking-widest hidden sm:inline">
                        Live UI
                      </span>
                    </div>

                    {/* Full Uncropped Interface Screenshot */}
                    <div className="relative flex-1 w-full overflow-hidden bg-[#0c0c0c]">
                      <Image
                        src="/projects/intervia.png"
                        alt="Intervia AI-powered technical interview simulator interface"
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.018]"
                      />
                    </div>
                  </div>
                )}

                {activeView === "room" && (
                  <div className="w-full h-full p-5 sm:p-7 bg-[#4A4A4A] text-[#FFFFE3] font-mono text-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between pb-3 border-b border-[#CBCBCB]/25">
                      <span className="text-[#CBCBCB] uppercase tracking-widest text-[10px]">
                        intervia.session // round-01
                      </span>
                      <span className="px-2 py-0.5 bg-[#6D8196] text-[#FFFFE3] text-[10px] uppercase">
                        OTP Verified
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto py-3">
                      <div className="border border-[#CBCBCB]/25 p-3.5 bg-black/15 space-y-2">
                        <span className="text-[10px] text-[#CBCBCB] uppercase tracking-wider flex items-center gap-1.5">
                          <Terminal className="w-3 h-3 text-[#6D8196]" />
                          Code Workspace
                        </span>
                        <pre className="text-[11px] text-[#FFFFE3]/90 leading-relaxed overflow-x-auto">
{`function solve(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (seen.has(diff)) return [seen.get(diff), i];
    seen.set(nums[i], i);
  }
}`}
                        </pre>
                      </div>
                      <div className="border border-[#CBCBCB]/25 p-3.5 bg-black/15 flex flex-col justify-between space-y-2">
                        <span className="text-[10px] text-[#CBCBCB] uppercase tracking-wider">
                          AI Interviewer Prompt
                        </span>
                        <p className="text-[11px] text-[#FFFFE3]/90 leading-relaxed font-sans">
                          &ldquo;Good O(n) hash map approach. How would you adapt memory allocation if the input array were streamed over a distributed socket?&rdquo;
                        </p>
                        <div className="text-[10px] text-[#CBCBCB] pt-2 border-t border-[#CBCBCB]/20 flex justify-between">
                          <span>Latency: 184ms</span>
                          <span>Voice Mode: In Progress</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] text-[#CBCBCB] flex items-center justify-between pt-2 border-t border-[#CBCBCB]/20">
                      <span>PostgreSQL + Prisma Persisted</span>
                      <span>Adaptive Difficulty Loop</span>
                    </div>
                  </div>
                )}

                {activeView === "architecture" && (
                  <div className="w-full h-full p-6 sm:p-8 bg-surface text-foreground flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-[#CBCBCB] dark:border-[#CBCBCB]/25 pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      <span>System Architecture Blueprint</span>
                      <span className="text-[#6D8196]">REST + ACID Persistence</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto py-4">
                      <div className="p-4 border border-[#CBCBCB] dark:border-[#CBCBCB]/30 bg-background space-y-1.5">
                        <span className="font-mono text-[10px] text-[#6D8196] uppercase">01 / Client</span>
                        <p className="font-heading font-bold text-sm">React + Framer Motion</p>
                        <p className="text-xs text-muted">Interactive coding room &amp; real-time state.</p>
                      </div>
                      <div className="p-4 border border-[#4A4A4A] bg-[#4A4A4A] text-[#FFFFE3] space-y-1.5">
                        <span className="font-mono text-[10px] text-[#CBCBCB] uppercase">02 / API Core</span>
                        <p className="font-heading font-bold text-sm">Node.js + Express</p>
                        <p className="text-xs text-[#CBCBCB]">6-digit OTP auth, session guards &amp; AI eval.</p>
                      </div>
                      <div className="p-4 border border-[#CBCBCB] dark:border-[#CBCBCB]/30 bg-background space-y-1.5">
                        <span className="font-mono text-[10px] text-[#6D8196] uppercase flex items-center gap-1">
                          <Database className="w-3 h-3" /> 03 / Data
                        </span>
                        <p className="font-heading font-bold text-sm">PostgreSQL + Prisma</p>
                        <p className="text-xs text-muted">Supabase relational schema &amp; logs.</p>
                      </div>
                    </div>

                    <div className="font-mono text-[11px] text-muted border-t border-[#CBCBCB] dark:border-[#CBCBCB]/25 pt-3 flex items-center justify-between">
                      <span>End-to-End Type Safety</span>
                      <span>Modular REST Controllers</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Editorial Case Study Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6D8196] mb-2">
                <span>Case Study 01</span>
                <span>/</span>
                <span>{featured.category}</span>
              </div>
              <h3 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-foreground">
                {featured.title}
              </h3>
            </div>

            <p className="font-sans text-[15px] sm:text-base text-foreground/85 leading-[1.68]">
              {featured.longDescription || featured.description}
            </p>

            {/* Core Capabilities */}
            <div className="border-t border-foreground/15 pt-5 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted block">
                Core Capabilities
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {featured.features.slice(0, 5).map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="w-3.5 h-3.5 text-[#6D8196] shrink-0 mt-1" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Index */}
            <div className="border-t border-foreground/15 pt-5 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted block">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 border border-foreground/20 bg-surface text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Triggers */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setSelectedProject(featured)}
                className="arch-btn-primary cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Inspect Case Study</span>
              </button>

              <a
                href={featured.github || siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-btn-secondary"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
