"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const SCENES = [
  { id: "home", num: "01", label: "Entry" },
  { id: "projects", num: "02", label: "Work" },
  { id: "skills", num: "03", label: "Systems" },
  { id: "about", num: "04", label: "Identity" },
  { id: "contact", num: "05", label: "Contact" },
];

export function SceneHud() {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    SCENES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <aside
      aria-label="Scene navigation telemetry"
      className="fixed left-5 bottom-6 z-[65] hidden xl:flex flex-col gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em]"
    >
      {SCENES.map((s) => {
        const active = activeId === s.id;
        return (
          <button
            key={s.id}
            onClick={() => jumpTo(s.id)}
            className={cn(
              "flex items-center gap-2 text-left transition-all duration-200 cursor-pointer",
              active ? "text-foreground" : "text-muted/60 hover:text-muted"
            )}
          >
            <span
              className={cn(
                "h-px transition-all duration-300",
                active ? "w-5 bg-[#B86B4B]" : "w-2 bg-[var(--border-subtle)]"
              )}
            />
            <span>{s.num}</span>
            <span className={active ? "opacity-100" : "opacity-0 group-hover:opacity-100"}>
              {s.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
