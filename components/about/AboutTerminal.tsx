"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import Link from "next/link";
import { useTerminal } from "@/hooks/useTerminal";
import type { Line } from "@/lib/terminal/engine";

const SUGGESTIONS = [
  { label: "help", command: "help" },
  { label: "projects", command: "projects" },
  { label: "whoami", command: "whoami" },
  { label: "supply chain", command: "recommend a project for supply chain" },
] as const;

/**
 * AboutTerminal — interactive portfolio terminal.
 *
 * Features:
 *   • Natural-language + structured commands routed through lib/terminal/engine
 *   • Session memory (first-visit greeting, last-section recall, command history)
 *   • Suggestion chips for discoverability (prototype)
 *   • Easter eggs: sudo hire-me, unlock secret, matrix, coffee
 *   • Auto-scroll to section on `cd work`, `projects vision`, etc.
 *
 * No external AI calls — all intents resolved against local portfolio data.
 */
export default function AboutTerminal(): JSX.Element {
  const {
    entries,
    input,
    setInput,
    submit,
    runCommand,
    historyPrev,
    historyNext,
  } = useTerminal();

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      historyPrev();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      historyNext();
    }
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <div
      className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--surface)]"
      onClick={focusInput}
      role="presentation"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.8125rem",
        lineHeight: 1.7,
      }}
    >
      <div className="flex items-center gap-1.5 border-b border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
        <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#FF5F57" }} />
        <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#FFBD2E" }} />
        <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: "#28CA41" }} />
        <span className="ml-2 text-[0.75rem] tracking-[0.08em] text-[var(--fg-muted)]">
          ~/abhinaysai — zsh
        </span>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
        {SUGGESTIONS.map((chip) => (
          <button
            key={chip.command}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(chip.command);
            }}
            className="rounded-sm border border-[var(--border)] px-2.5 py-1 text-[0.75rem] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {chip.label}
          </button>
        ))}
      </div>

      <div
        ref={bodyRef}
        className="h-[340px] overflow-y-auto scroll-smooth px-[18px] py-4"
        style={{ scrollbarWidth: "thin" }}
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            {entry.input !== null && (
              <div className="flex gap-1.5 text-[var(--fg-muted)]">
                <span className="shrink-0 text-[var(--accent)]">$</span>
                <span className="text-[var(--fg)]">{entry.input}</span>
              </div>
            )}
            {entry.lines.map((line, i) => (
              <RenderedLine key={i} line={line} />
            ))}
          </div>
        ))}

        <div className="flex items-center gap-1.5">
          <span className="shrink-0 text-[var(--accent)]">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            aria-label="Terminal input"
            className="flex-1 bg-transparent text-[var(--fg)] caret-[var(--accent)] outline-none placeholder-[var(--fg-muted)] focus:outline-none focus:ring-0"
            placeholder="type 'help' or ask anything…"
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.8125rem" }}
          />
          <span
            className="h-[13px] w-[7px] animate-pulse bg-[var(--accent)]"
            aria-hidden="true"
          />
        </div>
      </div>

      <div
        className="flex justify-between border-t border-[var(--border)] px-[18px] py-3 text-[var(--fg-muted)]"
        style={{
          fontSize: "0.75rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        <span>/ Abhinaysai Kamineni</span>
        <span>2026</span>
      </div>
    </div>
  );
}

function RenderedLine({ line }: { line: Line }): JSX.Element {
  if (line.kind === "divider") {
    return <div className="my-1 border-t border-[var(--border)] opacity-50" />;
  }

  const toneClass = {
    muted: "text-[var(--fg-muted)]",
    accent: "text-[var(--accent)]",
    mono: "text-[var(--mono)]",
    fg: "text-[var(--fg)]",
    success: "text-[var(--mono)]",
    error: "text-[var(--accent)]",
  }[line.tone ?? "fg"];

  if (line.kind === "link" && line.href) {
    const isInternal = !line.external && line.href.startsWith("/");
    const content = (
      <span
        className={`${toneClass} underline decoration-[var(--border)] transition-colors hover:decoration-[var(--accent)]`}
      >
        {line.text}
      </span>
    );
    return isInternal ? (
      <div>
        <Link href={line.href} className="inline-block">
          {content}
        </Link>
      </div>
    ) : (
      <div>
        <a
          href={line.href}
          target={line.external ? "_blank" : undefined}
          rel={line.external ? "noopener noreferrer" : undefined}
          className="inline-block"
        >
          {content}
        </a>
      </div>
    );
  }

  return <div className={`${toneClass} whitespace-pre-wrap`}>{line.text}</div>;
}
