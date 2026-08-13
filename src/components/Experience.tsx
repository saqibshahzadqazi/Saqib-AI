import {useRef} from "react";
import {motion, useScroll, useSpring, useTransform} from "framer-motion";
import {experiences} from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);

  // Fill the timeline spine as the section scrolls through the viewport.
  const {scrollYProgress} = useScroll({
    target: trackRef,
    offset: ["start 65%", "end 55%"]
  });
  const scaleY = useSpring(scrollYProgress, {stiffness: 120, damping: 30, restDelta: 0.001});
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Seven years, <span className="text-gradient">three companies</span>, one direction
        </>
      }
      lead="From leading analytics teams to owning the multi-agent platforms and safety layers that enterprises run on."
    >
      <div ref={trackRef} className="relative">
        {/* Spine — sits left on mobile, centred from lg up. */}
        <div className="absolute left-[15px] top-2 h-full w-px bg-white/[0.08] lg:left-1/2 lg:-translate-x-1/2">
          <motion.div
            style={{scaleY}}
            className="h-full w-full origin-top bg-gradient-to-b from-cyanic via-skyic to-violetic"
          />
          <motion.span
            style={{top: glowY}}
            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyanic shadow-[0_0_18px_4px_rgba(34,211,238,0.6)]"
          />
        </div>

        <ol className="space-y-12 lg:space-y-20">
          {experiences.map((job, index) => {
            const alignRight = index % 2 === 1;

            return (
              <li key={job.company} className="relative">
                <div
                  className={`grid gap-6 lg:grid-cols-2 lg:gap-14 ${
                    alignRight ? "" : "lg:[&>*:first-child]:col-start-1"
                  }`}
                >
                  {/* Node marker */}
                  <span className="absolute left-[15px] top-3 z-10 grid h-[30px] w-[30px] -translate-x-1/2 place-items-center rounded-full border border-cyanic/40 bg-ink-950 lg:left-1/2">
                    <motion.span
                      className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-cyanic to-violetic"
                      animate={{scale: [1, 1.35, 1]}}
                      transition={{duration: 2.6, repeat: Infinity, delay: index * 0.4}}
                    />
                  </span>

                  <Reveal
                    direction={alignRight ? "left" : "right"}
                    className={alignRight ? "lg:col-start-2 lg:row-start-1" : "lg:col-start-1"}
                  >
                    <article className="ring-gradient ml-10 rounded-2xl bg-white/[0.025] p-6 backdrop-blur-sm lg:ml-0">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="rounded-full bg-cyanic/10 px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider text-cyanic">
                          {job.period}
                        </span>
                        <span className="font-mono text-[10.5px] text-[--muted]">{job.meta}</span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold leading-tight sm:text-xl">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-gradient">{job.company}</p>

                      <p className="mt-4 text-[13.5px] leading-relaxed text-[--muted]">{job.summary}</p>

                      <ul className="mt-5 space-y-2.5">
                        {job.bullets.map(bullet => (
                          <li key={bullet} className="flex gap-3 text-[13.5px] leading-relaxed text-white/75">
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyanic" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {job.stack.map(tech => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-white/65"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>

                  {/* Year plate on the opposite side (desktop only) */}
                  <div
                    className={`hidden lg:row-start-1 lg:flex lg:items-center ${
                      alignRight ? "lg:col-start-1 lg:justify-end" : "lg:col-start-2 lg:justify-start"
                    }`}
                  >
                    <span className="font-display text-6xl font-bold text-white/[0.06]">{job.start}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
