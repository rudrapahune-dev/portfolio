import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { GitHubSection } from "@/components/sections/github";
import { About } from "@/components/sections/about";
import { Timeline } from "@/components/sections/timeline";
import { SystemsLab } from "@/components/features/systems-lab";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/ui/footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { BackToTop } from "@/components/ui/back-to-top";
import { ToastProvider } from "@/components/ui/toast";
import { AiChat } from "@/components/features/ai-chat";
import { CommandPalette } from "@/components/features/command-palette";
import { EasterEgg } from "@/components/features/easter-egg";

export default function Home() {
  return (
    <ToastProvider>
      <div className="relative min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
        <CustomCursor />
        <ScrollProgress />
        <CommandPalette />
        <Navbar />

        <main>
          <Hero />
          <Projects />
          <GitHubSection />
          <About />
          <Timeline />
          <SystemsLab />
          <Skills />
          <Contact />
        </main>

        <Footer />
        <BackToTop />
        <AiChat />
        <EasterEgg />
      </div>
    </ToastProvider>
  );
}
