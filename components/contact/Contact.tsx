"use client";

import { useState } from "react";
import AnimatedHeading from "@/components/ui/AnimatedHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/content/site";

export default function Contact(): JSX.Element {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact" className="pt-14 pb-16 md:pt-16 md:pb-20">
      <div className="container-editorial">
        <AnimatedHeading as="h2" className="t-display mb-5">
          Contact.
        </AnimatedHeading>

        <p className="t-body max-w-xl !text-[color:color-mix(in_srgb,var(--fg)_88%,transparent)]">
          Technical discussions on agent systems, evaluation, or AI
          infrastructure—email is the fastest path.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={`mailto:${siteConfig.email}`} external={false} variant="primary">
            Email
          </Button>
          <button
            type="button"
            onClick={copyEmail}
            className="btn-lift btn-ghost-label inline-flex items-center justify-center gap-2 rounded-sm border border-[rgba(255,255,255,0.35)] px-6 py-3.5 transition-colors hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            {copied ? "Copied" : "Copy email"}
          </button>
          <Button href={siteConfig.social.linkedin} external variant="outline">
            LinkedIn
          </Button>
          <Button href={siteConfig.social.github} external variant="outline">
            GitHub
          </Button>
          <Button href={siteConfig.resumeFallback} external variant="outline">
            Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
