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
import { clipRevealRight, editorialEase, viewportOnce } from "@/lib/motion";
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
    <section id="projects" className="section-padding relative border-b border-[var(--border-subtle)]">
      <div className="container-wide">
        <SectionHeading
          number="01"
          label="Scene 02 / Selected Work"
          title="Featured Engineering"
          description="An interactive case study of Intervia alongside live system architecture exploration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column (7 cols): Interactive 3D Case Study Stage */}
          <div className="lg:col-span-7 perspective-stage space-y-4">
            <motion.div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              variants={clipRevealRight}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative bg-surface border border-[var(--border-subtle)] overflow-hidden shadow-2xl"
            >
              {/* Top Interactive View Switcher Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] bg-surface-secondary/70 font-mono text-[11px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => setActiveView("visual")}
                    className={cn(
                      "px-2.5 py-1 transition-colors cursor-pointer uppercase tracking-wider",
                      activeView === "visual"
                        ? "bg-[#5F2E1B] text-white font-medium"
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
                        ? "bg-[#5F2E1B] text-white font-medium"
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
                        ? "bg-[#5F2E1B] text-white font-medium"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    03 / Stack Flow
                  </button>
                </div>

                <span className="hidden sm:inline text-[var(--accent-light)] font-medium uppercase tracking-[0.15em]">
                  {featured.status}
                </span>
              </div>

              {/* Stage Viewport */}
              <div className="relative aspect-[16/10] bg-[#020403] overflow-hidden">
                {activeView === "visual" && (
                  <div className="w-full h-full flex flex-col group">
                    <div className="flex items-center justify-between px-3.5 py-2 bg-[#141413] border-b border-white/10 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-white/25" />
                        <span className="w-2 h-2 rounded-full bg-[#5F2E1B]" />
                      </div>
                      <span className="font-mono text-[10px] text-[#A5A5A5] tracking-wider">
                        intervia.app — AI Interview Simulator
                      </span>
                      <span className="font-mono text-[9px] text-[#B86B4B] uppercase tracking-widest hidden sm:inline">
                        Live UI
                      </span>
                    </div>

                    <div className="relative flex-1 w-full overflow-hidden bg-[#020403]">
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
                  <div className="w-full h-full p-5 sm:p-7 bg-[#141413] text-[#F4F2ED] font-mono text-xs flex flex-col justify-between">
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="text-[#A5A5A5] uppercase tracking-widest text-[10px]">
                        intervia.session // round-01
                      </span>
                      <span className="px-2 py-0.5 bg-[#5F2E1B] text-white text-[10px] uppercase">
                        OTP Verified
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-auto py-3">
                      <div className="border border-white/10 p-3.5 bg-[#020403] space-y-2">
                        <span className="text-[10px] text-[#A5A5A5] uppercase tracking-wider flex items-center gap-1.5">
                          <Terminal className="w-3 h-3 text-[#B86B4B]" />
                          Code Workspace
                        </span>
                        <pre className="text-[11px] text-[#F4F2ED]/90 leading-relaxed overflow-x-auto">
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
                      <div className="border border-white/10 p-3.5 bg-[#1A2324]/60 flex flex-col justify-between space-y-2">
                        <span className="text-[10px] text-[#B86B4B] uppercase tracking-wider">
                          AI Interviewer Prompt
                        </span>
                        <p className="text-[11px] text-[#F4F2ED]/90 leading-relaxed font-sans">
                          &ldquo;Good O(n) hash map approach. How would you adapt memory allocation if the input array were streamed over a distributed socket?&rdquo;
                        </p>
                        <div className="text-[10px] text-[#A5A5A5] pt-2 border-t border-white/10 flex justify-between">
                          <span>Latency: 184ms</span>
                          <span>Voice Mode: In Progress</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-[10px] text-[#A5A5A5] flex items-center justify-between pt-2 border-t border-white/10">
                      <span>PostgreSQL + Prisma Persisted</span>
                      <span>Adaptive Difficulty Loop</span>
                    </div>
                  </div>
                )}

                {activeView === "architecture" && (
                  <div className="w-full h-full p-6 sm:p-8 bg-[#141413] text-[#F4F2ED] flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                      <span>System Architecture Blueprint</span>
                      <span className="text-[#B86B4B]">REST + ACID Persistence</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto py-4">
                      <div className="p-4 border border-white/10 bg-[#020403] space-y-1.5">
                        <span className="font-mono text-[10px] text-[#B86B4B] uppercase">01 / Client</span>
                        <p className="font-heading font-bold text-sm text-white">React + Framer Motion</p>
                        <p className="text-xs text-[#A5A5A5]">Interactive coding room &amp; real-time state.</p>
                      </div>
                      <div className="p-4 border border-[#5F2E1B] bg-[#5F2E1B]/20 text-[#F4F2ED] space-y-1.5">
                        <span className="font-mono text-[10px] text-[#B86B4B] uppercase">02 / API Core</span>
                        <p className="font-heading font-bold text-sm text-white">Node.js + Express</p>
                        <p className="text-xs text-[#F4F2ED]/80">6-digit OTP auth, session guards &amp; AI eval.</p>
                      </div>
                      <div className="p-4 border border-white/10 bg-[#1A2324]/70 space-y-1.5">
                        <span className="font-mono text-[10px] text-[#B86B4B] uppercase flex items-center gap-1">
                          <Database className="w-3 h-3" /> 03 / Data
                        </span>
                        <p className="font-heading font-bold text-sm text-white">PostgreSQL + Prisma</p>
                        <p className="text-xs text-[#A5A5A5]">Supabase relational schema &amp; logs.</p>
                      </div>
                    </div>

                    <div className="font-mono text-[11px] text-[#A5A5A5] border-t border-white/10 pt-3 flex items-center justify-between">
                      <span>End-to-End Type Safety</span>
                      <span>Modular REST Controllers</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right Column (5 cols): Editorial Case Study Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.65, ease: editorialEase }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-light)] mb-2">
                <span>Case Study 01</span>
                <span>/</span>
                <span>{featured.category}</span>
              </div>
              <h3 className="font-heading font-bold text-3xl sm:text-4xl tracking-tight text-foreground dark:text-white">
                {featured.title}
              </h3>
            </div>

            <p className="font-sans text-[15px] sm:text-base text-foreground/85 leading-[1.68]">
              {featured.longDescription || featured.description}
            </p>

            {/* Core Capabilities */}
            <div className="border-t border-[var(--border-subtle)] pt-5 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted block">
                Core Capabilities
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {featured.features.slice(0, 5).map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check className="w-3.5 h-3.5 text-[var(--accent-light)] shrink-0 mt-1" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Index */}
            <div className="border-t border-[var(--border-subtle)] pt-5 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted block">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {featured.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 border border-[var(--border-subtle)] bg-surface text-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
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
