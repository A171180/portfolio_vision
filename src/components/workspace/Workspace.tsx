import { motion } from "motion/react";
import { ButterflyLayer } from "@/components/ButterflyLayer";
import { Toaster } from "@/components/ui/sonner";
import { GlassNav } from "@/components/workspace/GlassNav";
import { HomeSection } from "@/components/workspace/HomeSection";
import { AboutSection } from "@/components/workspace/AboutSection";
import { SkillsSection } from "@/components/workspace/SkillsSection";
import { ContactSection } from "@/components/workspace/ContactSection";
import { type SectionId } from "@/data/portfolio";

export type WorkspaceProps = {
  active: SectionId;
  evening: boolean;
  reduced: boolean;
  onJump: (id: SectionId) => void;
  onEvening: () => void;
  onHighlight: (slugs: string[]) => void;
  onSent: () => void;
};

export function Workspace({
  active,
  evening,
  reduced,
  onJump,
  onEvening,
  onHighlight,
  onSent,
}: WorkspaceProps) {
  return (
    <>
      <ButterflyLayer reduced={reduced} />
      <motion.div
        initial={{ opacity: 0, scale: reduced ? 1 : 1.04, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: reduced ? 0.2 : 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <div
          aria-hidden
          className="grid-floor pointer-events-none fixed inset-0 opacity-60 [mask-image:radial-gradient(90%_70%_at_50%_35%,black,transparent)]"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed left-1/2 top-0 h-[60vh] w-[70vw] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--glow), transparent 70%)" }}
        />

        <GlassNav active={active} onJump={onJump} evening={evening} onEvening={onEvening} />

        <main className="relative z-10">
          <HomeSection onJump={onJump} reduced={reduced} />
          <AboutSection />
          <SkillsSection onHighlight={onHighlight} />
          <ContactSection onSent={onSent} />
          <footer className="border-t border-glass-line px-5 py-10 text-center font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Aditya Sharma
          </footer>
        </main>
        <Toaster />
      </motion.div>
    </>
  );
}
