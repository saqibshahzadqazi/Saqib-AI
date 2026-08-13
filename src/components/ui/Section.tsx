import type {ReactNode} from "react";
import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Consistent section shell: anchor target, eyebrow, heading, lead, body. */
export default function Section({id, eyebrow, title, lead, children, className = ""}: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-24 sm:py-32 ${className}`}>
      <div className="shell">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-cyanic to-transparent" />
            <p className="eyebrow">{eyebrow}</p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h2>
        </Reveal>

        {lead && (
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[--muted] sm:text-lg">{lead}</p>
          </Reveal>
        )}

        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}
