"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Terminal } from "lucide-react";

export function EasterEgg() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    console.log(
      "%c✦ Rudra Pahune — Spatial Systems Portfolio%c\nEngineered with Next.js, Three.js, GLSL, GSAP ScrollTrigger & Framer Motion.\nTry the Konami sequence: ↑ ↑ ↓ ↓ ← → ← → B A",
      "color: #B86B4B; font-size: 14px; font-weight: bold; font-family: monospace;",
      "color: #929292; font-size: 12px; font-family: monospace;"
    );

    const konamiCode = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let currentIndex = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === konamiCode[currentIndex].toLowerCase()) {
        currentIndex++;
        if (currentIndex === konamiCode.length) {
          setUnlocked(true);
          currentIndex = 0;
        }
      } else {
        currentIndex = 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {unlocked && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          className="fixed inset-0 z-[350] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <div className="relative max-w-md w-full p-6 sm:p-8 bg-[#141413] border border-[#5F2E1B] shadow-2xl text-center font-sans text-[#F4F2ED]">
            <button
              onClick={() => setUnlocked(false)}
              className="absolute top-4 right-4 p-2 text-[#929292] hover:text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 mx-auto mb-4 bg-[#5F2E1B]/25 text-[#B86B4B] flex items-center justify-center border border-[#5F2E1B]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/10 bg-[#020403] text-[#B86B4B] text-[11px] font-mono mb-3">
              <Terminal className="w-3.5 h-3.5" />
              KONAMI_SEQUENCE_VERIFIED
            </div>
            <h3 className="text-xl font-heading font-bold text-white mb-2">
              Spatial Keystroke Unlocked
            </h3>
            <p className="text-sm text-[#929292] mb-5 leading-relaxed">
              You triggered the hidden keyboard sequence while exploring the environment.
            </p>
            <div className="p-3.5 bg-[#020403] text-xs font-mono text-[#F4F2ED] border border-white/10 flex items-center justify-between">
              <span>EXPLORER_STATUS: VERIFIED</span>
              <span className="text-[#B86B4B] font-semibold">+100 CURIOSITY</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
