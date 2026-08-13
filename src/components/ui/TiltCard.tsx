import {useRef, type ReactNode} from "react";
import {motion, useMotionTemplate, useMotionValue, useSpring, useTransform} from "framer-motion";
import {usePrefersReducedMotion} from "../../lib/hooks";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees on each axis. */
  intensity?: number;
};

/**
 * Pointer-tracking 3D tilt with a spotlight that follows the cursor.
 * Pointer handlers are attached for mouse input only — touch devices get the
 * plain card, which is the right call for both feel and battery.
 */
export default function TiltCard({children, className = "", intensity = 8}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = {stiffness: 180, damping: 18, mass: 0.4};
  const rotateX = useSpring(useTransform(py, [0, 1], [intensity, -intensity]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-intensity, intensity]), spring);

  const glowX = useTransform(px, value => `${value * 100}%`);
  const glowY = useTransform(py, value => `${value * 100}%`);
  const glow = useMotionTemplate`radial-gradient(340px circle at ${glowX} ${glowY}, rgba(34,211,238,0.13), transparent 68%)`;

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  }

  function handleLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={reduced ? undefined : {rotateX, rotateY, transformPerspective: 1000}}
      className={`group relative preserve-3d ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{background: glow}}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}
