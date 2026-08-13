import {useEffect, useState} from "react";

/** Subscribes to a media query and re-renders when it flips. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/** True when the visitor has asked the OS to reduce motion. */
export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** True on touch-first / small screens, used to scale 3D quality down. */
export const useIsMobile = () => useMediaQuery("(max-width: 768px)");

/**
 * Returns the id of the section currently filling the viewport.
 * Uses IntersectionObserver rather than scroll math so it stays cheap.
 */
export function useScrollSpy(ids: readonly string[], offset = 96): string {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const visible = new Map<string, number>();

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        let best = "";
        let bestRatio = 0;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      {
        rootMargin: `-${offset}px 0px -45% 0px`,
        threshold: [0, 0.15, 0.35, 0.6, 0.9]
      }
    );

    const nodes = ids.map(id => document.getElementById(id)).filter((n): n is HTMLElement => Boolean(n));
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, [ids, offset]);

  return active;
}

/** Tracks whether the page has been scrolled past a threshold. */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
