"use client";

import { useState } from "react";
import { experience } from "@/content/experience";
import { education } from "@/content/education";
import AnimatedHeading from "@/components/ui/AnimatedHeading";

const PREVIEW_BULLETS = 2;

function ExperienceArticle({
  job,
}: {
  job: (typeof experience)[number];
}): JSX.Element {
  const [expanded, setExpanded] = useState(false);
  const hasMore = job.bullets.length > PREVIEW_BULLETS;
  const visible = expanded ? job.bullets : job.bullets.slice(0, PREVIEW_BULLETS);

  return (
    <article
      className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-10 md:grid-cols-12"
    >
      <div className="md:col-span-4">
        <p className="t-label text-[var(--accent)]">{job.dates}</p>
        <p className="t-caption mt-2">{job.location}</p>
      </div>
      <div className="md:col-span-8">
        <h3 className="t-headline">{job.title}</h3>
        <p className="t-body mt-2" style={{ color: "var(--fg)" }}>
          {job.company}
        </p>
        <ul className="mt-6 space-y-3">
          {visible.map((b, i) => (
            <li key={i} className="t-body relative pl-5">
              <span
                className="absolute left-0 top-[0.7em] h-px w-2 bg-[var(--accent)]"
                aria-hidden="true"
              />
              {b}
            </li>
          ))}
        </ul>
        {hasMore ? (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 t-caption text-[var(--accent)] transition-colors hover:text-[var(--fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            aria-expanded={expanded}
          >
            {expanded
              ? "Show less"
              : `Show ${job.bullets.length - PREVIEW_BULLETS} more`}
          </button>
        ) : null}
      </div>
    </article>
  );
}

export default function Experience(): JSX.Element {
  return (
    <section id="experience" className="pt-16 pb-32 md:pt-20 md:pb-40">
      <div className="container-editorial">
        <AnimatedHeading as="h2" className="t-display mb-16">
          Where I’ve shipped.
        </AnimatedHeading>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
          <div className="space-y-14 md:col-span-12">
            {experience.map((job) => (
              <ExperienceArticle
                key={`${job.company}-${job.dates}`}
                job={job}
              />
            ))}
          </div>
        </div>

        <div className="mt-24 md:mt-28">
          <h3 className="t-display mb-10">Education.</h3>
          <div className="space-y-10">
            {education.map((ed) => (
              <article
                key={`${ed.school}-${ed.dates}`}
                className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-10 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <p className="t-label text-[var(--accent)]">{ed.dates}</p>
                  <p className="t-caption mt-2">{ed.location}</p>
                </div>
                <div className="md:col-span-8">
                  <h4 className="t-headline">{ed.degree}</h4>
                  <p className="t-body mt-2" style={{ color: "var(--fg)" }}>
                    {ed.school}
                  </p>
                  {ed.details.length > 0 ? (
                    <ul className="mt-6 space-y-3">
                      {ed.details.map((d, i) => (
                        <li key={i} className="t-body relative pl-5">
                          <span
                            className="absolute left-0 top-[0.7em] h-px w-2 bg-[var(--accent)]"
                            aria-hidden="true"
                          />
                          {d}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
