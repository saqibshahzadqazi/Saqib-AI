import {useEffect, useLayoutEffect, useMemo, useRef, useState} from "react";
import {usePrefersReducedMotion} from "../../lib/hooks";

type TagSphereProps = {
  tags: string[];
  /** Upper bound on the rendered diameter; it shrinks to fit narrow screens. */
  maxSize?: number;
  className?: string;
};

/** Roughly the half-width of the widest label, used to inset the orbit radius
 *  so no tag can spill outside the box on small screens. */
const LABEL_INSET = 54;

/**
 * A rotating sphere of text labels, projected by hand onto 2D transforms.
 *
 * Doing the projection ourselves (rather than nesting CSS 3D transforms) means
 * every label stays upright and legible, and gives us per-label depth cueing
 * through scale and opacity. All animation is written straight to the DOM
 * inside rAF, so this never triggers a React re-render.
 */
export default function TagSphere({tags, maxSize = 380, className = ""}: TagSphereProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = usePrefersReducedMotion();

  // Measured box width — the sphere is sized from its container, not a constant.
  const [size, setSize] = useState(maxSize);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const measure = () => {
      const width = wrapper.getBoundingClientRect().width;
      if (width > 0) setSize(Math.min(maxSize, width));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [maxSize]);

  const radius = Math.max(60, size / 2 - LABEL_INSET);
  const cameraDistance = radius * 2.2;

  /** Fixed positions on the sphere, evenly spread by Fibonacci lattice. */
  const points = useMemo(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return tags.map((_, i) => {
      const y = tags.length === 1 ? 0 : 1 - (i / (tags.length - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * ring * radius,
        y: y * radius,
        z: Math.sin(theta) * ring * radius
      };
    });
  }, [tags, radius]);

  useEffect(() => {
    let frame = 0;
    let angleY = 0;
    let angleX = -0.22;
    // Pointer influence, eased toward the target each frame.
    let speedY = 0.0038;
    let speedX = 0;
    let targetSpeedY = 0.0038;
    let targetSpeedX = 0;

    const wrapper = wrapperRef.current;

    function onPointerMove(event: PointerEvent) {
      if (!wrapper || event.pointerType !== "mouse") return;
      const rect = wrapper.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      targetSpeedY = 0.0038 + nx * 0.026;
      targetSpeedX = -ny * 0.02;
    }

    function onPointerLeave() {
      targetSpeedY = 0.0038;
      targetSpeedX = 0;
    }

    function project() {
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      for (let i = 0; i < points.length; i++) {
        const node = itemRefs.current[i];
        if (!node) continue;

        const p = points[i];
        // Rotate around Y, then around X.
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const scale = cameraDistance / (cameraDistance - z2);
        const opacity = Math.max(0.18, Math.min(1, (scale - 0.66) / 1.05));

        node.style.transform = `translate3d(calc(-50% + ${(x1 * scale).toFixed(2)}px), calc(-50% + ${(
          y2 * scale
        ).toFixed(2)}px), 0) scale(${scale.toFixed(3)})`;
        node.style.opacity = opacity.toFixed(3);
        node.style.zIndex = String(Math.round(scale * 100));
      }
    }

    function tick() {
      speedY += (targetSpeedY - speedY) * 0.06;
      speedX += (targetSpeedX - speedX) * 0.06;
      angleY += speedY;
      angleX = Math.max(-0.6, Math.min(0.6, angleX + speedX));
      project();
      frame = requestAnimationFrame(tick);
    }

    // Reduced motion: lay the sphere out once and leave it alone.
    if (reduced) {
      project();
      return;
    }

    frame = requestAnimationFrame(tick);
    wrapper?.addEventListener("pointermove", onPointerMove);
    wrapper?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      wrapper?.removeEventListener("pointermove", onPointerMove);
      wrapper?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [points, cameraDistance, reduced]);

  return (
    <div
      ref={wrapperRef}
      className={`relative mx-auto aspect-square w-full select-none overflow-hidden ${className}`}
      style={{maxWidth: maxSize}}
      aria-hidden="true"
    >
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_68%)] blur-2xl" />

      {tags.map((tag, i) => (
        <span
          key={tag}
          ref={node => {
            itemRefs.current[i] = node;
          }}
          className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-[--muted] backdrop-blur-sm transition-colors hover:border-cyanic/50 hover:text-cyanic"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
