import {navItems, profile} from "../data/profile";
import Icon from "./ui/Icon";
import Magnetic from "./ui/Magnetic";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] py-14">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyanic to-violetic font-display text-sm font-bold text-ink-950">
                {profile.initials}
              </span>
              <div>
                <p className="font-display text-sm font-semibold">{profile.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[--muted]">
                  {profile.role}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-[--muted]">
              Building multi-agent systems, enterprise RAG, and LLM platforms that survive contact with
              regulated environments.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[--muted]">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {navItems.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-[--muted] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[--muted]">Elsewhere</p>
            <div className="mt-4 flex gap-2">
              {[
                {href: profile.links.github, icon: "github", label: "GitHub"},
                {href: profile.links.linkedin, icon: "linkedin", label: "LinkedIn"},
                {href: `mailto:${profile.email}`, icon: "mail", label: "Email"}
              ].map(link => (
                <Magnetic key={link.label} strength={8}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    aria-label={link.label}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-[--muted] transition-colors hover:border-cyanic/40 hover:text-white"
                  >
                    <Icon name={link.icon} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/[0.07] pt-6 sm:flex-row">
          <p className="text-center text-[12px] text-[--muted] sm:text-left">
            © {year} {profile.name}. Built with React, Three.js & Framer Motion.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[12px] text-[--muted] transition-colors hover:text-white"
          >
            Back to top
            <Icon name="arrow" className="h-3.5 w-3.5 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
