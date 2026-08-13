import {orbitTags} from "../data/profile";

/**
 * Infinite tech ticker. The track holds two identical copies of the list and
 * slides exactly -50%, so the loop point is seamless.
 */
export default function Marquee() {
  const items = [...orbitTags, ...orbitTags];

  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
          {items.map((tag, index) => (
            <div key={`${tag}-${index}`} className="flex items-center gap-10">
              <span className="font-mono text-sm text-[--muted] transition-colors hover:text-cyanic">
                {tag}
              </span>
              <span className="h-1 w-1 rounded-full bg-cyanic/40" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
