import {useEffect, useMemo, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {navItems, profile} from "../data/profile";
import {useScrollSpy, useScrolled} from "../lib/hooks";
import Icon from "./ui/Icon";
import Magnetic from "./ui/Magnetic";

export default function Navbar() {
  const ids = useMemo(() => navItems.map(item => item.id), []);
  const active = useScrollSpy(ids);
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);

  // Close the mobile sheet if the viewport grows past the breakpoint.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <nav className="shell">
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 ${
              scrolled ? "glass shadow-[0_8px_40px_-12px_rgba(0,0,0,0.7)]" : "border border-transparent"
            }`}
          >
            <a href="#home" className="group flex items-center gap-3" aria-label="Back to top">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyanic to-violetic font-display text-sm font-bold text-ink-950">
                {profile.initials}
              </span>
              <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
                {profile.name}
                <span className="block font-mono text-[10px] font-normal uppercase tracking-[0.2em] text-[--muted]">
                  {profile.role}
                </span>
              </span>
            </a>

            {/* Desktop links */}
            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map(item => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative block rounded-lg px-3.5 py-2 text-sm transition-colors ${
                        isActive ? "text-white" : "text-[--muted] hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-lg bg-white/[0.07] ring-1 ring-white/10"
                          transition={{type: "spring", stiffness: 380, damping: 32}}
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Magnetic className="hidden sm:inline-flex">
                <a
                  href="#contact"
                  className="ring-gradient inline-flex items-center gap-2 rounded-xl bg-white/[0.04] px-4 py-2 text-sm font-medium transition-colors hover:bg-white/[0.09]"
                >
                  Let&apos;s talk
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={() => setOpen(value => !value)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] lg:hidden"
              >
                <span className="relative block h-4 w-5">
                  <motion.span
                    animate={open ? {rotate: 45, y: 7} : {rotate: 0, y: 0}}
                    className="absolute left-0 top-0 h-[1.5px] w-full rounded bg-white"
                  />
                  <motion.span
                    animate={open ? {opacity: 0} : {opacity: 1}}
                    className="absolute left-0 top-[7px] h-[1.5px] w-full rounded bg-white"
                  />
                  <motion.span
                    animate={open ? {rotate: -45, y: -7} : {rotate: 0, y: 0}}
                    className="absolute bottom-0 left-0 h-[1.5px] w-full rounded bg-white"
                  />
                </span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
          >
            <div className="absolute inset-0 bg-ink-950/85 backdrop-blur-xl" onClick={() => setOpen(false)} />

            <motion.ul
              className="absolute inset-x-5 top-28 space-y-1 rounded-3xl border border-white/10 bg-ink-900/80 p-4"
              initial={{y: -18, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: -12, opacity: 0}}
              transition={{type: "spring", stiffness: 260, damping: 28}}
            >
              {navItems.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{opacity: 0, x: -14}}
                  animate={{opacity: 1, x: 0}}
                  transition={{delay: 0.05 + index * 0.045}}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base transition-colors ${
                      active === item.id ? "bg-white/[0.07] text-white" : "text-[--muted] hover:text-white"
                    }`}
                  >
                    {item.label}
                    <span className="font-mono text-[10px] text-cyanic/70">
                      0{index + 1}
                    </span>
                  </a>
                </motion.li>
              ))}

              <li className="pt-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyanic to-violetic px-4 py-3.5 text-sm font-semibold text-ink-950"
                >
                  <Icon name="mail" className="h-4 w-4" />
                  Email me
                </a>
              </li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
