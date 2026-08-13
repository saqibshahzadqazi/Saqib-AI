import {useEffect} from "react";
import {motion, useMotionValue, useSpring} from "framer-motion";
import {useMediaQuery, usePrefersReducedMotion} from "../lib/hooks";

/**
 * Soft light that trails the cursor. Mouse-only — pointer:fine keeps it off
 * touch devices, where it would just be a stuck blob in the corner.
 */
export default function CursorGlow() {
  const hasMouse = useMediaQuery("(pointer: fine)");
  const reduced = usePrefersReducedMotion();

  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const smoothX = useSpring(x, {stiffness: 120, damping: 20, mass: 0.5});
  const smoothY = useSpring(y, {stiffness: 120, damping: 20, mass: 0.5});

  useEffect(() => {
    if (!hasMouse || reduced) return;
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("mousemove", onMove, {passive: true});
    return () => window.removeEventListener("mousemove", onMove);
  }, [hasMouse, reduced, x, y]);

  if (!hasMouse || reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{left: smoothX, top: smoothY}}
      className="pointer-events-none fixed z-40 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.07),transparent_60%)] mix-blend-screen"
    />
  );
}
