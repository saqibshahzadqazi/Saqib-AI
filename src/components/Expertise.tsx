import {motion} from "framer-motion";
import {orbitTags, skillGroups} from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";
import TiltCard from "./ui/TiltCard";
import TagSphere from "./ui/TagSphere";

export default function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Expertise"
      title={
        <>
          The stack behind <span className="text-gradient">production GenAI</span>
        </>
      }
      lead="Nine areas I work across, from agent orchestration down to the safety layer that makes any of it deployable."
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-[15px] leading-[1.85] text-[--muted]">
              I'm not a single-framework engineer. Agentic systems fail at the seams — between retrieval and
              reasoning, between the model and the API it's allowed to call, between a confident answer and one
              an auditor can actually trace. Most of my work lives at those seams.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Agents", "RAG", "Evals", "Guardrails", "MLOps", "Voice"].map(chip => (
                <span
                  key={chip}
                  className="rounded-full border border-cyanic/20 bg-cyanic/[0.06] px-3 py-1 font-mono text-[11px] text-cyanic"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1} className="w-full justify-self-center">
          <TagSphere tags={orbitTags} maxSize={380} />
        </Reveal>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={(index % 3) * 0.08}>
            <TiltCard className="h-full rounded-2xl" intensity={6}>
              <motion.article
                whileHover={{y: -5}}
                transition={{type: "spring", stiffness: 320, damping: 24}}
                className="ring-gradient flex h-full flex-col rounded-2xl bg-white/[0.025] p-6 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyanic/20 to-violetic/20 text-cyanic ring-1 ring-white/10">
                    <Icon name={group.icon} />
                  </span>
                  <h3 className="font-display text-[15px] font-semibold leading-tight">{group.title}</h3>
                </div>

                <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-[--muted]">{group.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map(entry => (
                    <li
                      key={entry}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10.5px] text-white/70"
                    >
                      {entry}
                    </li>
                  ))}
                </ul>
              </motion.article>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
