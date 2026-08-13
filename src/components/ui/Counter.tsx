import {useEffect, useRef, useState} from "react";
import {animate, useInView} from "framer-motion";
import {usePrefersReducedMotion} from "../../lib/hooks";

type CounterProps = {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
};

/** Counts up from zero the first time it scrolls into view. */
export default function Counter({to, prefix = "", suffix = "", duration = 1.6, className}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once: true, margin: "-60px"});
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  // Keep one decimal for fractional targets (1.5M) and none for whole numbers.
  const decimals = Number.isInteger(to) ? 0 : 1;

  useEffect(() => {
    if (!inView) return;

    if (reduced) {
      setValue(to);
      return;
    }

    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: latest => setValue(latest)
    });
    return () => controls.stop();
  }, [inView, to, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
