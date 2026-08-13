import type {ReactNode} from "react";
import {motion} from "framer-motion";
import {usePrefersReducedMotion} from "../../lib/hooks";

type Direction = "up" | "down" | "left" | "right" | "none";

const offsets: Record<Direction, {x: number; y: number}> = {
  up: {x: 0, y: 32},
  down: {x: 0, y: -32},
  left: {x: 36, y: 0},
  right: {x: -36, y: 0},
  none: {x: 0, y: 0}
};

type RevealProps = {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  /** Fires once when scrolled into view; set false to replay on every pass. */
  once?: boolean;
};

/**
 * Scroll-triggered entrance animation. Collapses to a plain fade with no
 * transform when the visitor prefers reduced motion.
 */
export default function Reveal({children, delay = 0, direction = "up", className, once = true}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const offset = reduced ? offsets.none : offsets[direction];

  return (
    <motion.div
      className={className}
      initial={{opacity: 0, x: offset.x, y: offset.y, filter: reduced ? "none" : "blur(6px)"}}
      whileInView={{opacity: 1, x: 0, y: 0, filter: "blur(0px)"}}
      viewport={{once, margin: "-80px"}}
      transition={{
        duration: reduced ? 0.25 : 0.7,
        delay: reduced ? 0 : delay,
        ease: [0.21, 0.6, 0.35, 1]
      }}
    >
      {children}
    </motion.div>
  );
}
