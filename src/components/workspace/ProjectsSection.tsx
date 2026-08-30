import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PROJECTS, type Project } from "@/data/portfolio";
import { TiltCard } from "@/components/ui3d/TiltCard";

export function ProjectsSection({ highlight }: { highlight: string[] }) {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <p className="font-body text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Projects</p>
        <h2 className="mt-4 max-w-xl font-display text-[clamp(1.6rem,3.6vw,2.6rem)] font-semibold tracking-tight">
          Things I built, and what they taught me.
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const dim = highlight.length > 0 && !highlight.includes(p.slug);
            const visualTheme =
              p.slug === "creative-portfolio"
                ? {
                    gradient: "linear-gradient(135deg, rgba(217, 170, 104, 0.95), rgba(92, 66, 44, 0.9) 45%, rgba(25, 18, 12, 0.96))",
                    accent: "rgba(255, 250, 241, 0.18)",
                    title: "PORTFOLIO",
                    chip: "Editorial",
                  }
                : {
                    gradient: "linear-gradient(135deg, rgba(96, 130, 184, 0.9), rgba(31, 48, 80, 0.96) 45%, rgba(8, 13, 25, 1))",
                    accent: "rgba(176, 222, 255, 0.18)",
                    title: "AI MVP",
                    chip: "Product",
                  };

            return (
              <motion.div
                key={p.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                animate={{ opacity: dim ? 0.35 : 1 }}
              >
                <TiltCard
                  as="button"
                  ariaLabel={`Open case study: ${p.name}`}
                  onClick={() => setOpenProject(p)}
                  className="glass-panel group h-full w-full rounded-3xl p-6 text-left"
                  intensity={9}
                >
                  <div
                    className="relative mb-5 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10"
                    style={{ background: visualTheme.gradient }}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.35),transparent_30%),linear-gradient(rgba(255,255,255,0.04),rgba(255,255,255,0.02))]" />
                    <div className="absolute inset-0 opacity-80 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:28px_28px]" />
                    <div
                      className="absolute left-5 top-5 h-20 w-20 rounded-2xl border border-white/20 backdrop-blur-md"
                      style={{ background: visualTheme.accent }}
                    />
                    <div className="absolute bottom-5 right-5 w-[60%] rounded-2xl border border-white/15 bg-black/15 p-3 backdrop-blur-sm">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-white/70">{visualTheme.title}</span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/80">
                          {visualTheme.chip}
                        </span>
                      </div>
                      <div className="mt-3 h-10 rounded-xl bg-white/10" />
                      <div className="mt-2 flex gap-2">
                        <div className="h-2 flex-1 rounded-full bg-white/30" />
                        <div className="h-2 w-12 rounded-full bg-white/20" />
                      </div>
                    </div>
                    <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">
                      0{i + 1} / case study
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 font-body text-sm text-muted-foreground">{p.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-glass-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-block font-body text-[10px] uppercase tracking-[0.28em] text-primary">
                    Read case study →
                  </span>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-foreground/40 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setOpenProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`${openProject.name} case study`}
          >
            <motion.div
              initial={{ y: 40, scale: 0.97 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel my-auto w-full max-w-2xl rounded-3xl p-7 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{openProject.name}</h3>
                  <p className="mt-1 font-body text-sm text-muted-foreground">{openProject.tagline}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenProject(null)}
                  className="rounded-full border border-glass-line px-3 py-1.5 font-mono text-[10px] uppercase"
                >
                  Close
                </button>
              </div>

              <dl className="mt-7 space-y-5">
                {[
                  ["Overview", openProject.overview],
                  ["Problem", openProject.problem],
                  ["Solution", openProject.solution],
                  ["Development", openProject.development],
                  ["Result", openProject.result],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">{k}</dt>
                    <dd className="mt-1.5 font-body text-sm leading-relaxed text-foreground">{v}</dd>
                  </div>
                ))}
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">Tech stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {openProject.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-glass-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {(openProject.github || openProject.live) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {openProject.github && (
                    <a
                      href={openProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-glass-line px-5 py-2.5 font-body text-[10px] uppercase tracking-[0.24em]"
                    >
                      GitHub
                    </a>
                  )}
                  {openProject.live && (
                    <a
                      href={openProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-primary px-5 py-2.5 font-body text-[10px] uppercase tracking-[0.24em] text-primary-foreground"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
