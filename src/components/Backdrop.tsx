/** Fixed page background: grid, drifting aurora blobs, and a film-grain layer. */
export default function Backdrop() {
  return (
    <>
      {/* overflow-hidden matters: the blur blobs are wider than the viewport
          and would otherwise add horizontal page scroll. */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
        <div className="absolute inset-0 grid-bg" />

        <div className="absolute -left-40 -top-40 h-[38rem] w-[38rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),transparent_62%)] blur-3xl" />
        <div
          className="absolute -right-52 top-1/4 h-[42rem] w-[42rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.15),transparent_62%)] blur-3xl"
          style={{animationDelay: "-7s"}}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] animate-aurora rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.11),transparent_62%)] blur-3xl"
          style={{animationDelay: "-14s"}}
        />

        {/* Vignette to keep text contrast high toward the edges. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(4,6,13,0.85)_100%)]" />
      </div>

      <div className="noise" aria-hidden="true" />
    </>
  );
}
