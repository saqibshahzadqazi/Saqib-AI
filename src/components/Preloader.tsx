import {useEffect, useState} from "react";
import {AnimatePresence, motion} from "framer-motion";
import {profile} from "../data/profile";
import {usePrefersReducedMotion} from "../lib/hooks";

/**
 * Boot sequence. Runs a short fake-progress counter, then wipes away.
 * Locks body scroll while visible so the page can't be scrolled mid-animation.
 */
export default function Preloader({onDone}: {onDone: () => void}) {
  const reduced = usePrefersReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      onDone();
      return;
    }

    document.body.style.overflow = "hidden";

    const interval = window.setInterval(() => {
      setProgress(previous => {
        if (previous >= 100) return 100;
        // Ease out: fast at the start, slower as it approaches 100.
        return Math.min(100, previous + Math.max(1.6, (100 - previous) * 0.14));
      });
    }, 45);

    return () => {
      window.clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [reduced, onDone]);

  useEffect(() => {
    if (progress < 100) return;
    const timeout = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      onDone();
    }, 420);
    return () => window.clearTimeout(timeout);
  }, [progress, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink-950"
          exit={{opacity: 0, filter: "blur(10px)"}}
          transition={{duration: 0.6, ease: [0.7, 0, 0.3, 1]}}
        >
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6}}
            className="flex flex-col items-center"
          >
            <div className="relative grid h-20 w-20 place-items-center">
              <span className="absolute inset-0 rounded-2xl border border-cyanic/25" />
              <motion.span
                className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-cyanic border-r-violetic"
                animate={{rotate: 360}}
                transition={{duration: 1.15, repeat: Infinity, ease: "linear"}}
              />
              <span className="font-display text-xl font-bold text-gradient">{profile.initials}</span>
            </div>

            <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.35em] text-[--muted]">
              Initialising
            </p>

            <div className="mt-4 h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-cyanic to-violetic"
                style={{width: `${progress}%`}}
              />
            </div>

            <p className="mt-3 font-mono text-xs text-cyanic/90">{Math.round(progress)}%</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
