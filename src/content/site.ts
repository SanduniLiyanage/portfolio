export const site = {
  name: "Sanduni Liyanage",
  firstName: "Sanduni",
  initials: "SL",
  role: "Software engineering intern",
  title: "Sanduni Liyanage · Software Engineering Intern",
  description:
    "IT undergraduate at the University of Moratuwa. I build software that keeps working when things go wrong: an offline-first finance app, a feature-flag platform, and the offline layer of a live logistics app.",
  availability: "Open to software engineering internships",
  university: "University of Moratuwa",
  email: "sanduniliyanage519@gmail.com",
  github: "https://github.com/SanduniLiyanage",
  githubHandle: "SanduniLiyanage",
  linkedin: "https://www.linkedin.com/in/sanduni-liyanage-6w",
  linkedinHandle: "sanduni-liyanage-6w",
  cv: "/cv/Sanduni-Liyanage-CV.pdf",
  /** Where this site's own code lives, once it is published. */
  source: "https://github.com/SanduniLiyanage/portfolio",
} as const;

/** The public origin, for absolute URLs in metadata. Vercel provides the production host. */
export function siteUrl(): URL {
  const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!host) return new URL("http://localhost:3000");
  return new URL(host.startsWith("http") ? host : `https://${host}`);
}

/** In the order the sections appear on the home page. */
export const nav = [
  { label: "Projects", href: "/#projects" },
  { label: "Approach", href: "/#approach" },
  { label: "Achievements", href: "/#achievements" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Compose links for the "Email me" menu, each opening a new message to me. */
export const emailOptions = [
  { label: "Gmail", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`, external: true },
  { label: "Outlook", href: `https://outlook.office.com/mail/deeplink/compose?to=${site.email}`, external: true },
  { label: "Mail app on this device", href: `mailto:${site.email}`, external: false },
] as const;
