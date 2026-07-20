@import "tailwindcss" source(none);
@source "../src";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-navy: var(--navy);
  --color-navy-deep: var(--navy-deep);
  --color-steel: var(--steel);
  --color-ink: var(--ink);
  --font-display: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

:root {
  --radius: 0.5rem;

  /* Brand palette derived from TC Web logo */
  --navy-deep: oklch(0.22 0.06 254);   /* #0d1f3c-ish */
  --navy: oklch(0.32 0.09 254);        /* deep primary blue */
  --steel: oklch(0.55 0.11 250);       /* accent blue */
  --ink: oklch(0.14 0.03 254);         /* near-black bg */

  --background: oklch(0.985 0.005 250);
  --foreground: oklch(0.16 0.03 254);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.16 0.03 254);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.16 0.03 254);
  --primary: oklch(0.32 0.09 254);
  --primary-foreground: oklch(0.985 0.005 250);
  --secondary: oklch(0.95 0.01 250);
  --secondary-foreground: oklch(0.22 0.06 254);
  --muted: oklch(0.95 0.01 250);
  --muted-foreground: oklch(0.45 0.02 254);
  --accent: oklch(0.55 0.11 250);
  --accent-foreground: oklch(0.985 0.005 250);
  --destructive: oklch(0.55 0.22 27);
  --destructive-foreground: oklch(0.985 0 0);
  --border: oklch(0.9 0.01 250);
  --input: oklch(0.9 0.01 250);
  --ring: oklch(0.55 0.11 250);
}

.dark {
  --background: oklch(0.14 0.03 254);
  --foreground: oklch(0.98 0.005 250);
  --card: oklch(0.2 0.04 254);
  --card-foreground: oklch(0.98 0.005 250);
  --popover: oklch(0.2 0.04 254);
  --popover-foreground: oklch(0.98 0.005 250);
  --primary: oklch(0.55 0.11 250);
  --primary-foreground: oklch(0.14 0.03 254);
  --secondary: oklch(0.24 0.05 254);
  --secondary-foreground: oklch(0.98 0.005 250);
  --muted: oklch(0.24 0.05 254);
  --muted-foreground: oklch(0.7 0.02 250);
  --accent: oklch(0.55 0.11 250);
  --accent-foreground: oklch(0.14 0.03 254);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 12%);
  --ring: oklch(0.55 0.11 250);
}

@layer base {
  * {
    border-color: var(--color-border);
  }
  html {
    scroll-behavior: smooth;
  }
  body {
    background-color: var(--color-background);
    color: var(--color-foreground);
    font-family: var(--font-sans);
    font-feature-settings: "ss01", "cv11";
    -webkit-font-smoothing: antialiased;
  }
  h1, h2, h3, h4 {
    font-family: var(--font-display);
    letter-spacing: -0.02em;
  }
}

/* Signature grid overlay used on dark sections */
@utility bg-grid {
  background-image:
    linear-gradient(to right, oklch(1 0 0 / 0.05) 1px, transparent 1px),
    linear-gradient(to bottom, oklch(1 0 0 / 0.05) 1px, transparent 1px);
  background-size: 56px 56px;
}

@utility bg-grid-light {
  background-image:
    linear-gradient(to right, oklch(0 0 0 / 0.04) 1px, transparent 1px),
    linear-gradient(to bottom, oklch(0 0 0 / 0.04) 1px, transparent 1px);
  background-size: 56px 56px;
}

@utility text-gradient {
  background: linear-gradient(120deg, var(--color-foreground) 0%, var(--color-accent) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@utility glow {
  box-shadow:
    0 0 0 1px oklch(1 0 0 / 0.06),
    0 20px 60px -20px oklch(0.55 0.11 250 / 0.45);
}

@utility marquee {
  animation: marquee 40s linear infinite;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0px); }
  50%      { transform: translateY(-12px); }
}
@utility float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

@keyframes reveal-up {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
@utility reveal {
  animation: reveal-up 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}
@utility reveal-up {
  animation: reveal-up 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

@keyframes reveal-fade {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@utility reveal-fade {
  animation: reveal-fade 1.2s ease-out both;
}

@keyframes page-in {
  from { opacity: 0; transform: translateY(12px); filter: blur(6px); }
  to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
}
@utility page-in {
  animation: page-in 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both;
}

/* Logo glow on hover */
@keyframes logo-glow {
  0%, 100% { filter: drop-shadow(0 0 0 transparent); }
  50%      { filter: drop-shadow(0 0 18px oklch(0.55 0.14 250 / 0.75)); }
}
@utility logo-glow-hover {
  transition: filter 0.4s ease, transform 0.4s ease;
}
.logo-glow-hover:hover {
  animation: logo-glow 1.6s ease-in-out infinite;
  transform: scale(1.06) rotate(-2deg);
}

/* Gradient shimmer on text */
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@utility shimmer-text {
  background: linear-gradient(
    90deg,
    var(--color-foreground) 0%,
    var(--color-accent) 45%,
    var(--color-foreground) 90%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: shimmer 4s linear infinite;
}

/* Ambient orb */
@keyframes orb-drift {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(30px, -20px) scale(1.08); }
}
@utility orb-drift {
  animation: orb-drift 12s ease-in-out infinite;
}

/* Underline sweep for nav links */
@utility link-sweep {
  position: relative;
}
.link-sweep::after {
  content: "";
  position: absolute;
  left: 0; right: 0; bottom: -4px;
  height: 1px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.4s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.link-sweep:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}

/* Cursor spotlight */
@utility spotlight {
  background: radial-gradient(
    600px circle at var(--mx, 50%) var(--my, 50%),
    oklch(0.55 0.14 250 / 0.14),
    transparent 40%
  );
}

/* Tilt on hover */
@utility tilt-hover {
  transition: transform 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.tilt-hover:hover {
  transform: perspective(800px) rotateX(2deg) rotateY(-3deg) translateY(-4px);
}

/* Count-up base */
@keyframes count-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@utility count-in {
  animation: count-in 0.8s ease-out both;
}

