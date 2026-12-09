"use client";

import Link from "next/link";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
}

type AnchorProps = BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
};

type ButtonProps = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined;
};

type Props = AnchorProps | ButtonProps;

const base =
  "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]";

const variants: Record<Variant, string> = {
  primary:
    "btn-accent-label bg-[var(--accent)] hover:bg-[var(--accent)]/90",
  ghost:
    "btn-ghost-label bg-transparent hover:bg-[var(--bg-elevated)]",
  outline:
    "btn-ghost-label border border-[rgba(255,255,255,0.35)] hover:border-[var(--accent)]",
};

export const Button = forwardRef<HTMLElement, Props>(function Button(
  { children, variant = "primary", className, external, ...rest },
  ref,
) {
  const classes = cn(base, variants[variant], className);

  if ("href" in rest && rest.href) {
    const { href, ...anchorProps } = rest as AnchorProps;
    const isMailOrTel = /^(mailto:|tel:)/i.test(href);
    const isExternal = external ?? /^https?:\/\//.test(href);
    if (isExternal || isMailOrTel) {
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={isExternal && !isMailOrTel ? "_blank" : undefined}
          rel={isExternal && !isMailOrTel ? "noopener noreferrer" : undefined}
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        className={classes}
        {...anchorProps}
      >
        {children}
      </Link>
    );
  }

  const buttonProps = rest as ButtonProps;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      {...buttonProps}
    >
      {children}
    </button>
  );
});
