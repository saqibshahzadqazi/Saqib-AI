import {Suspense, lazy, useEffect, useState} from "react";
import {Canvas} from "@react-three/fiber";
import {useIsMobile, usePrefersReducedMotion} from "../lib/hooks";

const NeuralScene = lazy(() => import("./NeuralScene"));

/** Cheap feature probe so we can fall back instead of crashing on old GPUs. */
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(window.WebGLRenderingContext && canvas.getContext("webgl2")) ||
      Boolean(canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static stand-in shown when WebGL is unavailable. */
function Fallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="h-56 w-56 animate-floaty rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(34,211,238,.5),rgba(168,85,247,.28)_45%,transparent_70%)] blur-xl sm:h-80 sm:w-80" />
    </div>
  );
}

export default function HeroCanvas() {
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  /** Defer mounting until the browser is idle so the hero text paints first. */
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setWebgl(supportsWebGL());

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setReady(true), {timeout: 1200})
      : window.setTimeout(() => setReady(true), 300);

    return () => {
      if (window.cancelIdleCallback && typeof idle === "number") window.cancelIdleCallback(idle);
      else clearTimeout(idle as number);
    };
  }, []);

  if (webgl === false) return <Fallback />;

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {ready && (
        <Canvas
          camera={{position: [0, 0, 7.4], fov: 46}}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{antialias: !isMobile, alpha: true, powerPreference: "high-performance"}}
          // Pause rendering entirely while the hero is scrolled out of view.
          frameloop={reducedMotion ? "demand" : "always"}
        >
          <Suspense fallback={null}>
            <NeuralScene quality={isMobile ? "low" : "high"} calm={reducedMotion} />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
}
