"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SpatialEngine } from "@/webgl/SpatialEngine";

gsap.registerPlugin(ScrollTrigger);

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function SpatialCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<SpatialEngine | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (!detectWebGL()) {
      setWebglFailed(true);
      return;
    }

    const isMobile = window.matchMedia("(max-width: 768px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ctx: gsap.Context | null = null;
    let mounted = true;

    // Dynamically import Three.js engine so SSR stays completely clean
    import("@/webgl/SpatialEngine").then(({ SpatialEngine }) => {
      if (!mounted || !canvasRef.current) return;

      try {
        const engine = new SpatialEngine({
          canvas: canvasRef.current,
          isMobile,
          reducedMotion,
          onContextLost: () => setWebglFailed(true),
        });
        engineRef.current = engine;

        if (!reducedMotion) {
          ctx = gsap.context(() => {
            // Coordinated camera & monolith scroll choreography across scenes
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: "main",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.15,
              },
            });

            // Scene 01 -> 02 (Work): Camera pulls closer & slabs fan out
            tl.to(engine.scrollState, {
              progress: 0.25,
              camX: -1.1,
              camY: 0.45,
              camZ: 6.2,
              lookY: 0.1,
              monolithSpread: 1.4,
              coreScale: 0.85,
              ease: "none",
              duration: 0.25,
            })
              // Scene 02 -> 03 (Systems / Skills): Elevated spatial view
              .to(engine.scrollState, {
                progress: 0.55,
                camX: 0.8,
                camY: 1.3,
                camZ: 7.8,
                lookY: 0.25,
                monolithSpread: 2.1,
                coreScale: 1.15,
                ease: "none",
                duration: 0.3,
              })
              // Scene 03 -> 04 (About / Chronology): Restrained lateral profile
              .to(engine.scrollState, {
                progress: 0.8,
                camX: -0.6,
                camY: -0.2,
                camZ: 8.6,
                lookY: -0.1,
                monolithSpread: 0.9,
                coreScale: 0.92,
                ease: "none",
                duration: 0.25,
              })
              // Scene 04 -> 05 (Contact): Serene centered final composition
              .to(engine.scrollState, {
                progress: 1.0,
                camX: 0.0,
                camY: 0.15,
                camZ: 6.9,
                lookY: 0.0,
                monolithSpread: 0.4,
                coreScale: 1.05,
                ease: "none",
                duration: 0.2,
              });
          });
        }
      } catch (err) {
        console.warn("WebGL initialization fallback triggered:", err);
        setWebglFailed(true);
      }
    });

    return () => {
      mounted = false;
      ctx?.revert();
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  if (webglFailed) {
    // Graceful atmospheric fallback when WebGL is unavailable
    return (
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 72% 35%, rgba(26, 35, 36, 0.72) 0%, rgba(95, 46, 27, 0.16) 40%, #020403 82%)",
        }}
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none block"
      aria-hidden="true"
    />
  );
}
