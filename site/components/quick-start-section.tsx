"use client";

import { useState } from "react";

const steps = [
  {
    label: "Clone",
    code: "git clone https://github.com/anthropics/tpp-mobile-agentic-kit.git\ncd tpp-mobile-agentic-kit",
  },
  {
    label: "Install",
    code: "node bin/install.cjs --ai-platform claude --platform both -y",
  },
  {
    label: "Use",
    code: '/brainstorm "Add biometric auth"\n/plan biometric-auth\n/cook plans/260206-biometric-auth/plan.md',
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-3 right-3 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-card)] px-2 py-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export function QuickStartSection() {
  return (
    <section className="py-20 bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold">Quick Start</h2>
        <p className="mt-3 text-center text-[var(--color-text-secondary)]">
          Up and running in under 2 minutes
        </p>

        <div className="mt-10 space-y-6">
          {steps.map((step, i) => (
            <div key={step.label}>
              <div className="flex items-center gap-3 mb-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span className="font-semibold">{step.label}</span>
              </div>
              <div className="relative">
                <pre className="rounded-xl border border-[var(--color-border)] bg-[var(--color-code-bg)] p-4 pr-16 text-sm overflow-x-auto">
                  <code>{step.code}</code>
                </pre>
                <CopyButton text={step.code} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
