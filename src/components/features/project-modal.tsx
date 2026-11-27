"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Layers, Cpu } from "lucide-react";
import { type Project } from "@/config/portfolio";
import { editorialEase } from "@/lib/motion";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  isOpen?: boolean;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          transition={{ duration: 0.25, ease: editorialEase }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-[var(--border-subtle)] shadow-2xl z-10 p-6 sm:p-10 space-y-7 text-foreground font-sans"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-muted">{project.category}</span>
                <span className="px-2.5 py-0.5 bg-[#5F2E1B] text-white font-medium">
                  {project.status}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 border border-[var(--border-subtle)] hover:bg-[#5F2E1B] hover:border-[#5F2E1B] hover:text-white text-foreground transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-[var(--accent-light)]" />
              <span>Project Overview</span>
            </h3>
            <p className="text-[15px] sm:text-base text-foreground/85 leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>

          <div className="space-y-2.5 p-5 bg-surface-secondary/60 border border-[var(--border-subtle)]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground font-semibold flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-[var(--accent-light)]" />
              <span>Problem Statement &amp; Motivation</span>
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Technical interview candidates often struggle because static problem-solving does not replicate the dynamic dialogue, cognitive pressure, and adaptive questioning of real engineering interviews. Intervia creates an authentic AI-driven simulation loop to bridge this gap.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-[var(--accent-light)]" />
              <span>Engineering Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-mono border border-[var(--border-subtle)] bg-background text-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {project.features.length > 0 && (
            <div className="space-y-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Implemented Capabilities
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <CheckCircle2 className="w-4 h-4 text-[var(--accent-light)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
