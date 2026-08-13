import {useRef, type ReactNode} from "react";
import {motion, useMotionValue, useSpring} from "framer-motion";
import {usePrefersReducedMotion} from "../../lib/hooks";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** How far the element is allowed to drift toward the cursor, in px. */
  strength?: number;
};

/** Nudges its child toward the cursor, then springs back on exit. */
export default function Magnetic({children, className = "", strength = 14}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const x = useSpring(useMotionValue(0), {stiffness: 260, damping: 20, mass: 0.35});
  const y = useSpring(useMotionValue(0), {stiffness: 260, damping: 20, mass: 0.35});

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * strength * 2);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={{x, y}}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.div>
  );
}
