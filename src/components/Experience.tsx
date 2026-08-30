import { AnimatePresence, motion } from "motion/react";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { BookIntro } from "@/components/intro/BookIntro";
import { Cursor } from "@/components/ui3d/Cursor";
import { Particles } from "@/components/diary/Particles";
import { useAmbience } from "@/components/diary/useAmbience";
import { NAV, type SectionId } from "@/data/portfolio";

const Workspace = lazy(() => import("@/components/workspace/Workspace").then((m) => ({ default: m.Workspace })));

export function Experience() {
  const [phase, setPhase] = useState<"intro" | "workspace">("intro");
  const [active, setActive] = useState<SectionId>("home");
  const [evening, setEvening] = useState(false);
  const [reduced, setReduced] = useState(false);
  const { muted, toggleMute, pageTurn, blip, stopBed, startMusic } = useAmbience();

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("evening", evening);
  }, [evening]);

  /* track the active section for the nav */
  useEffect(() => {
    if (phase !== "workspace") return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.01, 0.25, 0.6] },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [phase]);

  const jump = useCallback(
    (id: SectionId) => {
      pageTurn();
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    },
    [pageTurn, reduced],
  );

  return (
    <div className="relative min-h-screen">
      <Cursor />
      <Particles evening={evening} />

      <AnimatePresence mode="wait">
        {phase === "intro" ? (
          <motion.div key="intro" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <BookIntro
              reduced={reduced}
              onPageTurn={pageTurn}
              onStartSound={() => {
                if (!muted) startMusic();
              }}
              muted={muted}
              onMute={() => toggleMute(evening)}
              onEnter={() => {
                stopBed();
                setPhase("workspace");
              }}
            />
          </motion.div>
        ) : (
          <Suspense fallback={null}>
            <Workspace
              active={active}
              evening={evening}
              reduced={reduced}
              onJump={jump}
              onEvening={() => setEvening((e) => !e)}
              onHighlight={() => blip(620, 0.08)}
              onSent={() => blip(880, 0.35, "triangle")}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}
