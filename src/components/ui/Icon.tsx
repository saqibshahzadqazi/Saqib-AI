type IconProps = {
  name: string;
  className?: string;
};

/**
 * Small inline icon set. Kept local (rather than an icon package) so the
 * bundle stays lean and everything renders without a network request.
 */
const paths: Record<string, JSX.Element> = {
  agents: (
    <>
      <circle cx="12" cy="5" r="2.4" />
      <circle cx="5" cy="18" r="2.4" />
      <circle cx="19" cy="18" r="2.4" />
      <path d="M12 7.4v3.4m0 0-5 4.8m5-4.8 5 4.8" />
    </>
  ),
  llm: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M9 9.5h6M9 13h6M9 16.5h3" />
    </>
  ),
  enterprise: (
    <>
      <path d="M4 20V7l7-3 7 3v13" />
      <path d="M4 20h16M9.5 20v-4.5h5V20M9 10h1.5M13.5 10H15" />
    </>
  ),
  voice: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
    </>
  ),
  python: (
    <>
      <path d="M12 3c3 0 4 1.2 4 3v2.5H9.5A3.5 3.5 0 0 0 6 12v1" />
      <path d="M12 21c-3 0-4-1.2-4-3v-2.5h6.5A3.5 3.5 0 0 0 18 12v-1" />
      <circle cx="10" cy="6" r=".9" fill="currentColor" stroke="none" />
      <circle cx="14" cy="18" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18a4 4 0 0 1-.6-7.95A5.5 5.5 0 0 1 17.3 9.2 3.9 3.9 0 0 1 17 18Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6Z" />
      <path d="m9.2 12 2 2 3.6-3.8" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20h16M7.5 20V11M12 20V5.5M16.5 20v-6" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 8 7.1 4.7a2 2 0 0 0 2.2 0L20.5 8" />
    </>
  ),
  phone: (
    <>
      <path d="M7 3.5h2.2l1.6 4-2 1.4a11 11 0 0 0 5.3 5.3l1.4-2 4 1.6V16a3.5 3.5 0 0 1-3.9 3.5A15.5 15.5 0 0 1 3.5 7.4 3.5 3.5 0 0 1 7 3.5Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6.5-6 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 15 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.4" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16M8 7.6v.1M12 16v-3.2a2 2 0 0 1 4 0V16" />
    </>
  ),
  github: (
    <>
      <path d="M15.5 21v-3.1c0-1-.3-1.7-.9-2.2 2.7-.3 5.1-1.4 5.1-5.7a4.4 4.4 0 0 0-1.2-3 4.1 4.1 0 0 0-.1-3s-1-.3-3.2 1.2a11 11 0 0 0-5.7 0C7.3 3.7 6.3 4 6.3 4a4.1 4.1 0 0 0-.1 3A4.4 4.4 0 0 0 5 10c0 4.3 2.4 5.4 5.1 5.7-.4.4-.7.9-.8 1.6-1.8.8-3.2-.4-4-1.4" />
    </>
  ),
  arrow: <path d="M5 12h13m-5.5-5.5L18.5 12 12.5 17.5" />,
  download: (
    <>
      <path d="M12 4v10m0 0 4-4m-4 4-4-4" />
      <path d="M5 18h14" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  spark: (
    <>
      <path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 20.5 10.2 12.6 4.5 10.8 10.2 9Z" />
    </>
  )
};

export default function Icon({name, className = "h-5 w-5"}: IconProps) {
  const content = paths[name];
  if (!content) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {content}
    </svg>
  );
}
