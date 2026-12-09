"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import type { Project } from "@/lib/types";
import { easeOutExpo } from "@/lib/motion";
import ProjectGithubLink from "@/components/work/ProjectGithubLink";

const MotionLink = motion(Link);

interface Props {
  project: Project;
  index: number;
}

export default function WorkRow({ project, index }: Props): JSX.Element {
  const num = String(index + 1).padStart(2, "0");
  const ref = useRef<HTMLAnchorElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-100, 100], [0.35, -0.35]), {
    stiffness: 180,
    damping: 28,
  });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-0.35, 0.35]), {
    stiffness: 180,
    damping: 28,
  });

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.85, delay: index * 0.07, ease: easeOutExpo }}
      className="group relative border-t border-[var(--border)] transition-colors hover:border-[var(--accent)]"
    >
      <MotionLink
        ref={ref}
        href={`/work/${project.slug}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: -2 }}
        transition={{ duration: 0.3, ease: easeOutExpo }}
        className="relative block py-11 md:py-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-1 items-start gap-5 md:gap-6">
            <span className="t-label mt-2 w-8 shrink-0 tabular-nums">
              {num}
            </span>

            {project.image ? (
              <div className="relative hidden h-[88px] w-[132px] shrink-0 overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface)] sm:block md:h-[104px] md:w-[156px]">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="156px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            ) : null}

            <div className="min-w-0 flex-1">
              <div className="mb-2 flex flex-wrap items-center gap-2.5">
                <h3 className="t-headline transition-colors duration-300 group-hover:text-[var(--accent)]">
                  {project.title}
                </h3>
                {project.status ? (
                  <span className="t-label rounded-sm border border-[var(--border)] px-2 py-0.5 text-[var(--accent)] normal-case tracking-normal">
                    {project.status}
                  </span>
                ) : null}
              </div>
              <p className="t-caption mb-3 max-w-xl text-[var(--accent)]">
                {project.heroMetric}
              </p>
              <p className="t-body max-w-xl">{project.narrative}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.pillars.map((p) => (
                  <span
                    key={p}
                    className="t-label border border-[var(--border)] px-2.5 py-1 text-[var(--accent)]"
                  >
                    {p}
                  </span>
                ))}
                {project.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="t-mono border border-[var(--border)] px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="shrink-0 md:min-w-[200px] lg:text-right">
            <div className="mb-5 flex flex-col gap-1.5">
              {project.metrics.slice(0, 3).map((m) => (
                <span key={m} className="t-caption">
                  {m}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3 md:justify-end">
              <span className="t-caption tabular-nums">{project.year}</span>
              <span className="text-lg text-[var(--accent)] transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ backgroundColor: project.color }}
        />
      </MotionLink>

      {(project.github || project.demo) && (
        <div className="flex flex-wrap items-center gap-4 pb-8 pl-[3.25rem] sm:pl-[calc(2rem+132px+1.25rem)] md:pl-[calc(2rem+156px+1.5rem)] lg:justify-end lg:pl-0">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="t-caption transition-colors hover:text-[var(--accent)]"
              onClick={(e) => e.stopPropagation()}
            >
              Live demo ↗
            </a>
          ) : null}
          {project.github ? (
            <ProjectGithubLink
              href={project.github}
              slug={project.slug}
              className="t-caption transition-colors hover:text-[var(--accent)]"
            >
              GitHub ↗
            </ProjectGithubLink>
          ) : null}
        </div>
      )}
    </motion.div>
  );
}
