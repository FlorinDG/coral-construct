const ic = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function PhoneIcon() {
  return (
    <svg {...ic}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg {...ic}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg {...ic}>
      <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2-5.4A8.4 8.4 0 1 1 21 11.5z" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg {...ic}>
      <path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Brush() {
  return (
    <svg className="brush" viewBox="0 0 600 64" preserveAspectRatio="none" aria-hidden>
      <path d="M6 30C70 18 190 15 310 14s210-4 282 4l4 9c-30 3-8 11-34 15-150 14-310 18-470 16-40 0-80 4-92-6-6-6-6-16 6-22z" />
      <path d="M40 50c120 4 300 2 470-6" className="brush-dry" />
      <path d="M520 20c30-1 52 1 72 4" className="brush-dry" />
    </svg>
  );
}

export function Check() {
  return (
    <svg {...ic} width={18} height={18}>
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg {...ic} width={18} height={18} className="arrow">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
