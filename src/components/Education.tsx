import {motion} from "framer-motion";
import {education} from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import TiltCard from "./ui/TiltCard";

export default function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          Where the <span className="text-gradient">fundamentals</span> came from
        </>
      }
      lead="Computer science all the way through — the maths and systems grounding that production ML still runs on."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((entry, index) => (
          <Reveal key={entry.degree} delay={index * 0.1}>
            <TiltCard className="h-full rounded-2xl" intensity={6}>
              <motion.article
                whileHover={{y: -5}}
                transition={{type: "spring", stiffness: 320, damping: 24}}
                className="ring-gradient relative h-full overflow-hidden rounded-2xl bg-white/[0.025] p-7 backdrop-blur-sm"
              >
                <span className="pointer-events-none absolute -right-10 -top-10 font-display text-[7rem] font-bold leading-none text-white/[0.035]">
                  {index === 0 ? "MS" : "BS"}
                </span>

                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyanic">{entry.period}</p>
                <h3 className="mt-4 font-display text-xl font-semibold leading-tight">{entry.degree}</h3>
                <p className="mt-1.5 text-sm text-gradient">{entry.school}</p>
                <p className="mt-4 text-[13.5px] leading-relaxed text-[--muted]">{entry.detail}</p>
              </motion.article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
