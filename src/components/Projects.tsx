import {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {projects, type Project} from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";
import TiltCard from "./ui/TiltCard";

/** Per-project accent, kept as full class strings so Tailwind can see them. */
const accents: Record<Project["accent"], {glow: string; text: string; ring: string}> = {
  cyan: {glow: "from-cyan-400/25", text: "text-cyan-300", ring: "ring-cyan-400/30"},
  violet: {glow: "from-violet-400/25", text: "text-violet-300", ring: "ring-violet-400/30"},
  sky: {glow: "from-sky-400/25", text: "text-sky-300", ring: "ring-sky-400/30"},
  emerald: {glow: "from-emerald-400/25", text: "text-emerald-300", ring: "ring-emerald-400/30"},
  amber: {glow: "from-amber-400/25", text: "text-amber-300", ring: "ring-amber-400/30"}
};

function ProjectModal({project, onClose}: {project: Project; onClose: () => void}) {
  const accent = accents[project.accent];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-md" onClick={onClose} />

      <motion.div
        initial={{y: 40, opacity: 0, scale: 0.97}}
        animate={{y: 0, opacity: 1, scale: 1}}
        exit={{y: 24, opacity: 0, scale: 0.98}}
        transition={{type: "spring", stiffness: 260, damping: 28}}
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900/95 sm:rounded-3xl"
      >
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b ${accent.glow} to-transparent`}
        />

        <div className="relative p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className={`font-mono text-[11px] uppercase tracking-[0.22em] ${accent.text}`}>
                {project.category}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
                {project.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors hover:bg-white/[0.1]"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-5 text-[15px] leading-relaxed text-[--muted]">{project.blurb}</p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {project.metrics.map(metric => (
              <div key={metric.label} className="glass rounded-xl p-3.5 text-center">
                <p className={`font-display text-lg font-bold sm:text-xl ${accent.text}`}>{metric.value}</p>
                <p className="mt-1 text-[10.5px] leading-tight text-[--muted]">{metric.label}</p>
              </div>
            ))}
          </div>

          <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-[--muted]">
            What I built
          </h4>
          <ul className="mt-4 space-y-3">
            {project.bullets.map(bullet => (
              <li key={bullet} className="flex gap-3 text-[14px] leading-relaxed text-white/80">
                <span className={`mt-[8px] h-1 w-1 shrink-0 rounded-full bg-current ${accent.text}`} />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-[--muted]">Stack</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.stack.map(tech => (
              <span
                key={tech}
                className={`rounded-lg bg-white/[0.05] px-2.5 py-1.5 font-mono text-[11px] text-white/80 ring-1 ${accent.ring}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <Section
        id="work"
        eyebrow="Selected work"
        title={
          <>
            Systems that went <span className="text-gradient">into production</span>
          </>
        }
        lead="Five projects where the AI had to hold up against auditors, clinicians, and real phone calls. Tap any card for the full breakdown."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => {
            const accent = accents[project.accent];
            // Feature the first card across both columns on desktop.
            const featured = index === 0;

            return (
              <Reveal
                key={project.name}
                delay={(index % 2) * 0.08}
                className={featured ? "md:col-span-2" : undefined}
              >
                <TiltCard className="h-full rounded-3xl" intensity={5}>
                  <motion.button
                    type="button"
                    onClick={() => setSelected(project)}
                    whileHover={{y: -6}}
                    transition={{type: "spring", stiffness: 300, damping: 24}}
                    className="ring-gradient group relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white/[0.025] p-7 text-left backdrop-blur-sm"
                  >
                    <div
                      className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <p className={`font-mono text-[11px] uppercase tracking-[0.22em] ${accent.text}`}>
                        {project.category}
                      </p>
                      <span className="font-mono text-[11px] text-white/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3
                      className={`relative mt-4 font-display font-semibold leading-tight ${
                        featured ? "text-2xl sm:text-3xl" : "text-xl"
                      }`}
                    >
                      {project.name}
                    </h3>

                    <p
                      className={`relative mt-4 flex-1 text-[14px] leading-relaxed text-[--muted] ${
                        featured ? "max-w-2xl" : ""
                      }`}
                    >
                      {project.blurb}
                    </p>

                    <div className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                      {project.metrics.map(metric => (
                        <div key={metric.label}>
                          <p className={`font-display text-base font-bold ${accent.text}`}>{metric.value}</p>
                          <p className="text-[10.5px] text-[--muted]">{metric.label}</p>
                        </div>
                      ))}
                    </div>

                    <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, featured ? 6 : 4).map(tech => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-white/65"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > (featured ? 6 : 4) && (
                          <span className="px-1 py-1 font-mono text-[10.5px] text-white/40">
                            +{project.stack.length - (featured ? 6 : 4)}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-2 text-[13px] font-medium text-white/85">
                        Case study
                        <Icon
                          name="arrow"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </motion.button>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
