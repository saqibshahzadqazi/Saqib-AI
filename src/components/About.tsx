import {motion} from "framer-motion";
import {profile, stats} from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";
import TiltCard from "./ui/TiltCard";

const facts = [
  {icon: "pin", label: "Based in", value: profile.location},
  {icon: "spark", label: "Focus", value: profile.tagline},
  {icon: "arrow", label: "Work model", value: profile.workModel}
];

/** Syntax-coloured line in the profile card. */
function Line({indent = 1, k, v, comma = true}: {indent?: number; k: string; v: string; comma?: boolean}) {
  return (
    <div style={{paddingLeft: `${indent * 1.25}rem`}} className="whitespace-pre-wrap break-words">
      <span className="text-skyic">&quot;{k}&quot;</span>
      <span className="text-[--muted]">: </span>
      <span className="text-emerald-300">&quot;{v}&quot;</span>
      {comma && <span className="text-[--muted]">,</span>}
    </div>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          I build AI that has to be <span className="text-gradient">right the first time</span>.
        </>
      }
      lead="Regulated environments don't forgive a confident wrong answer. That constraint shapes everything I ship."
    >
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        {/* ── Narrative ────────────────────────────────────────── */}
        <div>
          {profile.about.map((paragraph, index) => (
            <Reveal key={index} delay={index * 0.08}>
              <p className="mb-5 text-[15px] leading-[1.85] text-[--muted] sm:text-base">{paragraph}</p>
            </Reveal>
          ))}

          <Reveal delay={0.24}>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {facts.map(fact => (
                <div key={fact.label} className="glass rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-cyanic">
                    <Icon name={fact.icon} className="h-4 w-4" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em]">{fact.label}</span>
                  </div>
                  <p className="mt-2 text-sm leading-snug text-white/90">{fact.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map(stat => (
                <div key={stat.label} className="border-l border-white/10 pl-4">
                  <p className="font-display text-xl font-bold text-white">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[--muted]">{stat.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* ── Profile card ─────────────────────────────────────── */}
        <Reveal direction="left" delay={0.15}>
          <TiltCard className="rounded-2xl" intensity={6}>
            <div className="ring-gradient overflow-hidden rounded-2xl bg-ink-900/70 backdrop-blur-xl">
              <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                <span className="ml-2 font-mono text-[11px] text-[--muted]">engineer.json</span>
              </div>

              <div className="space-y-1 p-5 font-mono text-[12px] leading-relaxed sm:text-[13px]">
                <div className="text-[--muted]">{"{"}</div>
                <Line k="name" v={profile.name} />
                <Line k="role" v={profile.role} />
                <Line k="specialism" v={profile.tagline} />
                <Line k="location" v={profile.location} />
                <div className="pl-5">
                  <span className="text-skyic">&quot;domains&quot;</span>
                  <span className="text-[--muted]">: [</span>
                </div>
                {["GRC & compliance", "Banking (NDA)", "Healthcare", "HR & payroll", "Procurement"].map(
                  (domain, index, all) => (
                    <div key={domain} className="pl-10">
                      <span className="text-amber-300">&quot;{domain}&quot;</span>
                      {index < all.length - 1 && <span className="text-[--muted]">,</span>}
                    </div>
                  )
                )}
                <div className="pl-5 text-[--muted]">],</div>
                <div className="pl-5">
                  <span className="text-skyic">&quot;available&quot;</span>
                  <span className="text-[--muted]">: </span>
                  <motion.span
                    className="text-emerald-300"
                    animate={{opacity: [1, 0.45, 1]}}
                    transition={{duration: 2.4, repeat: Infinity, ease: "easeInOut"}}
                  >
                    true
                  </motion.span>
                </div>
                <div className="text-[--muted]">
                  {"}"}
                  <motion.span
                    className="ml-0.5 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-cyanic"
                    animate={{opacity: [1, 0]}}
                    transition={{duration: 0.85, repeat: Infinity, repeatType: "reverse"}}
                  />
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </Section>
  );
}
