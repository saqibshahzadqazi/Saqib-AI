import {Suspense, lazy, useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {profile, stats} from "../data/profile";
import {usePrefersReducedMotion} from "../lib/hooks";
import Counter from "./ui/Counter";
import Icon from "./ui/Icon";
import Magnetic from "./ui/Magnetic";

const HeroCanvas = lazy(() => import("../three/HeroCanvas"));

/** Cycles through the specialism list one word at a time. */
function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const interval = window.setInterval(() => {
      setIndex(value => (value + 1) % profile.rotatingRoles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reduced]);

  return (
    <span className="relative inline-flex h-[1.25em] min-w-[11ch] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{y: "100%", opacity: 0}}
          animate={{y: "0%", opacity: 1}}
          exit={{y: "-100%", opacity: 0}}
          transition={{duration: 0.45, ease: [0.33, 1, 0.68, 1]}}
          className="whitespace-nowrap bg-gradient-to-r from-cyanic to-violetic bg-clip-text text-transparent"
        >
          {profile.rotatingRoles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const container = {
  hidden: {},
  show: {transition: {staggerChildren: 0.09, delayChildren: 0.15}}
};

const item = {
  hidden: {opacity: 0, y: 26, filter: "blur(8px)"},
  show: {opacity: 1, y: 0, filter: "blur(0px)", transition: {duration: 0.75, ease: [0.21, 0.6, 0.35, 1]}}
};

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pt-28 pb-16 sm:pt-32">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
          {/* ── Copy ─────────────────────────────────────────────── */}
          <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
            <motion.div variants={item}>
              <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs text-[--muted]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available — {profile.availability}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl"
            >
              <RotatingRole />
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-[--muted] sm:text-base"
            >
              {profile.intro}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyanic to-violetic px-5 py-3 text-sm font-semibold text-ink-950 shadow-[0_10px_40px_-12px_rgba(34,211,238,0.7)] transition-transform hover:scale-[1.03]"
                >
                  View my work
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="ring-gradient inline-flex items-center gap-2 rounded-xl bg-white/[0.04] px-5 py-3 text-sm font-medium transition-colors hover:bg-white/[0.09]"
                >
                  <Icon name="mail" className="h-4 w-4" />
                  Get in touch
                </a>
              </Magnetic>

              <div className="flex items-center gap-2">
                {[
                  {href: profile.links.github, icon: "github", label: "GitHub"},
                  {href: profile.links.linkedin, icon: "linkedin", label: "LinkedIn"}
                ].map(link => (
                  <Magnetic key={link.label} strength={8}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={link.label}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-[--muted] transition-colors hover:border-cyanic/40 hover:text-white"
                    >
                      <Icon name={link.icon} />
                    </a>
                  </Magnetic>
                ))}
              </div>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-12 grid max-w-xl grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4"
            >
              {stats.map(stat => (
                <div key={stat.label}>
                  <dt className="font-display text-2xl font-bold text-white sm:text-[1.7rem]">
                    <Counter to={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-wider text-[--muted]">{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ── 3D scene ─────────────────────────────────────────── */}
          <motion.div
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 1.2, delay: 0.25, ease: [0.21, 0.6, 0.35, 1]}}
            className="relative order-first aspect-square w-full max-w-[20rem] justify-self-center sm:max-w-[26rem] lg:order-none lg:max-w-none"
          >
            {/* Glow puddle behind the canvas. */}
            <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.14),transparent_65%)] blur-2xl" />
            <Suspense fallback={null}>
              <HeroCanvas />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        transition={{delay: 1.6, duration: 0.8}}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[--muted] transition-colors hover:text-white sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-10 w-6 rounded-full border border-white/15">
          <motion.span
            className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cyanic"
            animate={{y: [0, 14, 0], opacity: [1, 0.2, 1]}}
            transition={{duration: 1.9, repeat: Infinity, ease: "easeInOut"}}
          />
        </span>
      </motion.a>
    </section>
  );
}
