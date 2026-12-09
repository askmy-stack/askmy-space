"use client";

import { connectLinks, siteConfig } from "@/content/site";

/**
 * Prototype Connect grid — quick-link tiles inspired by bhavyagdev.
 * Resume falls back to LinkedIn until public/resume.pdf exists.
 */
export default function ConnectGrid(): JSX.Element {
  return (
    <section id="connect" className="border-b border-[var(--border)] py-14 md:py-16">
      <div className="container-editorial">
        <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h2 className="t-display">Connect.</h2>
          <p className="t-label">Shortcuts. Resume · mail · social.</p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[var(--border)] sm:grid-cols-2 lg:grid-cols-3">
          {connectLinks.map((link) => {
            const isResume = link.label === "Resume";
            const href = isResume ? siteConfig.resumeFallback : link.href;
            const external = isResume ? true : link.external;

            return (
              <a
                key={link.label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="group flex min-h-[72px] items-center justify-between gap-4 bg-[var(--bg)] px-5 py-5 transition-colors hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
              >
                <span className="t-caption !text-[var(--fg)] font-medium group-hover:text-[var(--accent)] transition-colors">
                  {link.label}
                  {isResume ? (
                    <span className="ml-2 t-label inline normal-case tracking-normal text-[var(--fg-muted)]">
                      via LinkedIn
                    </span>
                  ) : null}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[var(--fg-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                >
                  ↗
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
