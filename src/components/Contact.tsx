import {useState} from "react";
import {motion} from "framer-motion";
import {profile} from "../data/profile";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import Icon from "./ui/Icon";
import Magnetic from "./ui/Magnetic";

const channels = [
  {icon: "mail", label: "Email", value: profile.email, href: `mailto:${profile.email}`},
  {icon: "phone", label: "Phone", value: profile.phone, href: `tel:${profile.phoneHref}`},
  {icon: "pin", label: "Location", value: profile.location, href: undefined},
  {icon: "linkedin", label: "LinkedIn", value: "Connect on LinkedIn", href: profile.links.linkedin}
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({name: "", email: "", company: "", message: ""});

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard is unavailable (insecure context / denied) — the mailto
      // links below still work, so there's nothing to recover from here.
    }
  }

  /**
   * No backend to post to, so the form composes a pre-filled email and hands
   * off to the visitor's mail client. See the README for wiring up Formspree
   * or a serverless function instead.
   */
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Project enquiry from ${form.name || "your site"}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      "",
      form.message
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-cyanic/60 focus:bg-white/[0.05]";

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Got an AI problem that <span className="text-gradient">has to work</span>?
        </>
      }
      lead={profile.availability + " · " + profile.workModel}
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        {/* ── Direct channels ──────────────────────────────────── */}
        <div className="space-y-3">
          {channels.map((channel, index) => {
            const inner = (
              <motion.div
                whileHover={{x: 4}}
                transition={{type: "spring", stiffness: 320, damping: 24}}
                className="ring-gradient flex items-center gap-4 rounded-2xl bg-white/[0.025] p-4 backdrop-blur-sm"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyanic/20 to-violetic/20 text-cyanic ring-1 ring-white/10">
                  <Icon name={channel.icon} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[--muted]">
                    {channel.label}
                  </p>
                  <p className="truncate text-sm text-white/90">{channel.value}</p>
                </div>
              </motion.div>
            );

            return (
              <Reveal key={channel.label} delay={index * 0.07}>
                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}

          <Reveal delay={0.3}>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 px-4 py-3.5 text-sm text-[--muted] transition-colors hover:border-cyanic/50 hover:text-white"
            >
              {copied ? "Email copied to clipboard" : "Copy email address"}
            </button>
          </Reveal>
        </div>

        {/* ── Message form ─────────────────────────────────────── */}
        <Reveal direction="left" delay={0.12}>
          <form onSubmit={handleSubmit} className="ring-gradient rounded-3xl bg-white/[0.025] p-6 backdrop-blur-sm sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[--muted]">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={event => setForm({...form, name: event.target.value})}
                  placeholder="Jane Doe"
                  className={field}
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[--muted]">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={event => setForm({...form, email: event.target.value})}
                  placeholder="jane@company.com"
                  className={field}
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="company" className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[--muted]">
                Company <span className="normal-case tracking-normal text-white/30">(optional)</span>
              </label>
              <input
                id="company"
                value={form.company}
                onChange={event => setForm({...form, company: event.target.value})}
                placeholder="Acme Inc."
                className={field}
              />
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.22em] text-[--muted]">
                What are you building?
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={event => setForm({...form, message: event.target.value})}
                placeholder="A few lines about the problem, the stack, and the timeline."
                className={`${field} resize-none`}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <Magnetic>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyanic to-violetic px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_10px_40px_-12px_rgba(34,211,238,0.7)] transition-transform hover:scale-[1.03]"
                >
                  Send message
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </Magnetic>
              <p className="text-[12px] leading-snug text-[--muted]">
                Opens your mail app with the message ready to send.
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
