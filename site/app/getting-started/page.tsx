"use client";

import { useState } from "react";

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="absolute top-3 right-3 rounded-md border border-[var(--color-border)] bg-[var(--color-bg-card)] px-2 py-1 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="relative mt-3">
      <pre className="rounded-xl border border-[var(--color-border)] bg-[var(--color-code-bg)] p-4 pr-16 text-sm overflow-x-auto">
        <code>{code}</code>
      </pre>
      <CopyButton text={code} />
    </div>
  );
}

export default function GettingStartedPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Getting Started</h1>
      <p className="mt-2 text-[var(--color-text-secondary)]">
        Get up and running with tpp-mobile-agentic-kit in under 2 minutes.
      </p>

      {/* Step 1 */}
      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-white">1</span>
          Clone the repository
        </h2>
        <CodeBlock code="git clone https://github.com/anthropics/tpp-mobile-agentic-kit.git\ncd tpp-mobile-agentic-kit" />
      </section>

      {/* Step 2 */}
      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-white">2</span>
          Run the installer
        </h2>
        <CodeBlock code="node bin/install.cjs" />
        <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
          Or use flags for non-interactive install:
        </p>
        <CodeBlock code="node bin/install.cjs --ai-platform claude --platform both -y" />
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-left">
                <th className="pb-2 pr-4 font-semibold">Flag</th>
                <th className="pb-2 pr-4 font-semibold">Description</th>
                <th className="pb-2 font-semibold">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-2 pr-4"><code>--ai-platform</code></td>
                <td className="py-2 pr-4">claude, codex, antigravity, or all</td>
                <td className="py-2">Auto-detect</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-2 pr-4"><code>--platform</code></td>
                <td className="py-2 pr-4">ios, android, or both</td>
                <td className="py-2">both</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-2 pr-4"><code>-y</code></td>
                <td className="py-2 pr-4">Skip confirmation prompts</td>
                <td className="py-2">false</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Step 3 */}
      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-white">3</span>
          Initialize documentation
        </h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Always run this first when starting work on any project:
        </p>
        <CodeBlock code="/docs-init" />
      </section>

      {/* Step 4 */}
      <section className="mt-10">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-white">4</span>
          Start building
        </h2>
        <CodeBlock code={`/brainstorm "Add biometric auth to login"\n/plan biometric-auth\n/cook plans/260206-biometric-auth/plan.md`} />
      </section>

      {/* Common commands */}
      <section className="mt-12 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6">
        <h2 className="text-lg font-semibold mb-4">Common Commands Cheat Sheet</h2>
        <div className="space-y-2 text-sm">
          {[
            ["/brainstorm", "Debate solutions and trade-offs"],
            ["/plan", "Create implementation plan"],
            ["/cook", "Execute plan: code → test → fix → review"],
            ["/fix", "Fix bugs (variants: fast, hard, parallel, ci)"],
            ["/test", "Run test suite"],
            ["/debug", "Investigate issues"],
            ["/git-cm", "Commit with conventional message"],
            ["/git-pr", "Create pull request"],
            ["/docs-init", "Initialize project documentation"],
          ].map(([cmd, desc]) => (
            <div key={cmd} className="flex items-start gap-3">
              <code className="shrink-0 rounded-md bg-[var(--color-code-bg)] px-2 py-0.5 text-[var(--color-accent)] font-medium">{cmd}</code>
              <span className="text-[var(--color-text-secondary)]">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Troubleshooting */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold">Troubleshooting</h2>
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <h3 className="font-medium">Skills not activating?</h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Re-run the installer: <code>node bin/install.cjs -y</code>. Check symlinks exist in <code>~/.claude/skills/</code>.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <h3 className="font-medium">Node version issues?</h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Requires Node.js &gt;= 16. Check with <code>node --version</code>.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4">
            <h3 className="font-medium">Need to uninstall?</h3>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Run <code>node bin/uninstall.cjs</code> to cleanly remove all symlinks and configurations.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
