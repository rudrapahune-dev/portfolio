import { SpatialCanvas } from "@/components/webgl/spatial-canvas";
import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { GitHubSection } from "@/components/sections/github";
import { Skills } from "@/components/sections/skills";
import { SystemsLab } from "@/components/features/systems-lab";
import { About } from "@/components/sections/about";
import { Timeline } from "@/components/sections/timeline";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/ui/footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { BackToTop } from "@/components/ui/back-to-top";
import { SceneHud } from "@/components/ui/scene-hud";
import { ToastProvider } from "@/components/ui/toast";
import { AiChat } from "@/components/features/ai-chat";
import { CommandPalette } from "@/components/features/command-palette";
import { EasterEgg } from "@/components/features/easter-egg";

export default function Home() {
  return (
    <ToastProvider>
      <div className="relative min-h-screen bg-transparent text-foreground selection:bg-[#5F2E1B] selection:text-white">
        {/* Persistent Interactive WebGL Spatial Architecture */}
        <SpatialCanvas />

        <CustomCursor />
        <ScrollProgress />
        <CommandPalette />
        <Navbar />

        <main className="relative z-10">
          {/* Scene 01 — Introduction & Architectural Core */}
          <Hero />

          {/* Scene 02 — Selected Work & Live Engineering Activity */}
          <Projects />
          <GitHubSection />

          {/* Scene 03 — Technical Constellation & Systems Workbench */}
          <Skills />
          <SystemsLab />

          {/* Scene 04 — Authentic Identity & Chronology */}
          <About />
          <Timeline />

          {/* Scene 05 — Final Contact Scene */}
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>

        <SceneHud />
        <BackToTop />
        <AiChat />
        <EasterEgg />
      </div>
    </ToastProvider>
  );
}
