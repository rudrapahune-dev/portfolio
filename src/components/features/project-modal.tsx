"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, AlertCircle, Layers, Cpu } from "lucide-react";
import { type Project } from "@/config/portfolio";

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
          className="fixed inset-0 bg-background/85 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-surface border border-[#CBCBCB] dark:border-[#CBCBCB]/30 shadow-2xl z-10 p-6 sm:p-10 space-y-7 text-foreground font-sans"
        >
          <div className="flex items-start justify-between gap-4 border-b border-[#CBCBCB] dark:border-[#CBCBCB]/25 pb-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className="text-muted">{project.category}</span>
                <span className="px-2.5 py-0.5 bg-[#6D8196] text-[#FFFFE3] font-medium">
                  {project.status}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-heading font-bold tracking-tight text-foreground">
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 border border-[#CBCBCB] dark:border-[#CBCBCB]/30 hover:bg-foreground hover:text-background text-foreground transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-foreground" />
              <span>Project Overview</span>
            </h3>
            <p className="text-[15px] sm:text-base text-foreground/85 leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>

          <div className="space-y-2.5 p-5 bg-background border border-[#CBCBCB] dark:border-[#CBCBCB]/25">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground font-semibold flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Problem Statement &amp; Motivation</span>
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              Technical interview candidates often struggle because static problem-solving does not replicate the dynamic dialogue, cognitive pressure, and adaptive questioning of real engineering interviews. Intervia creates an authentic AI-driven simulation loop to bridge this gap.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-foreground" />
              <span>Engineering Stack</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-mono border border-[#CBCBCB] dark:border-[#CBCBCB]/30 bg-background text-foreground"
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
                    <CheckCircle2 className="w-4 h-4 text-[#6D8196] shrink-0 mt-0.5" />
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
