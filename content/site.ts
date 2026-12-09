export const siteConfig = {
  name: "Abhinaysai Kamineni",
  alias: "ABHINAYSAI",
  monogram: "AK",
  role: "Full Stack AI Engineer",
  /** Short, brand-led tagline used in tab titles + social cards. */
  tagShort: "Full Stack AI Engineer",
  tagline:
    "Abhinaysai Kamineni. Full Stack AI Engineer building reliable agents, context engineering, evaluation, and AI infrastructure. Meridian, Cortex, clinical EEG research, and Tool-semantics.",
  email: "kamineniabhinaysai@gmail.com",
  location: "Washington, DC",
  /** Prototype availability status shown in the hero identity strip. */
  availability: "Open to roles",
  url: "https://askmystack.space",
  /**
   * Drop a PDF at public/resume.pdf when ready.
   * Until then the Connect Resume tile falls back to LinkedIn.
   */
  resumeUrl: "/resume.pdf",
  resumeFallback: "https://linkedin.com/in/abhinaysai-kamineni",
  social: {
    linkedin: "https://linkedin.com/in/abhinaysai-kamineni",
    github: "https://github.com/askmy-stack",
    medium: "https://medium.com/@kamineniabhinaysai",
    twitter: "https://x.com/ask_my_stack",
  },
} as const;

export const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Connect tile grid — bhavyagdev-inspired quick links. */
export const connectLinks = [
  {
    label: "LinkedIn",
    href: siteConfig.social.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    href: siteConfig.social.github,
    external: true,
  },
  {
    label: "Resume",
    href: siteConfig.resumeUrl,
    external: true,
    /** Used when resume PDF is missing — UI falls back client-side if needed. */
    fallbackHref: siteConfig.resumeFallback,
  },
  {
    label: "Mail",
    href: `mailto:${siteConfig.email}`,
    external: false,
  },
  {
    label: "X",
    href: siteConfig.social.twitter,
    external: true,
  },
  {
    label: "Medium",
    href: siteConfig.social.medium,
    external: true,
  },
] as const;
