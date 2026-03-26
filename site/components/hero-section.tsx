import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[var(--color-accent-light)] to-transparent" />

      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-1.5 text-sm text-[var(--color-text-secondary)] mb-6">
          <span className="inline-block h-2 w-2 rounded-full bg-[var(--color-success)]" />
          v1.1.0 — Claude Code + Codex + Antigravity
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          <span className="text-[var(--color-accent)]">TPP</span> Mobile{" "}
          <br className="hidden sm:block" />
          Agentic Kit
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--color-text-secondary)] sm:text-xl">
          Supercharge your iOS &amp; Android development with AI-powered skills,
          agents, and automated workflows.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/getting-started"
            className="rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/skills"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] px-6 py-3 text-sm font-semibold text-[var(--color-text)] shadow-sm hover:border-[var(--color-accent)] transition-colors"
          >
            View Skills
          </Link>
        </div>

        {/* Terminal mockup */}
        <div className="mx-auto mt-16 max-w-2xl rounded-xl border border-[var(--color-border)] bg-[var(--color-code-bg)] p-1 shadow-2xl">
          <div className="flex items-center gap-2 px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-2 text-xs text-[var(--color-text-muted)]">terminal</span>
          </div>
          <pre className="px-4 py-3 text-left text-sm !bg-transparent">
            <code>
              <span className="text-[var(--color-text-muted)]">$</span>{" "}
              <span className="text-[var(--color-accent)]">/brainstorm</span>{" "}
              <span className="text-[var(--color-text-secondary)]">&quot;Add biometric auth to login&quot;</span>
              {"\n"}
              <span className="text-[var(--color-success)]">✓</span> Scouted codebase — 3 approaches found
              {"\n"}
              <span className="text-[var(--color-text-muted)]">$</span>{" "}
              <span className="text-[var(--color-accent)]">/plan</span>{" "}
              <span className="text-[var(--color-text-secondary)]">biometric-auth</span>
              {"\n"}
              <span className="text-[var(--color-success)]">✓</span> Plan created → plans/260206-biometric-auth/
              {"\n"}
              <span className="text-[var(--color-text-muted)]">$</span>{" "}
              <span className="text-[var(--color-accent)]">/cook</span>{" "}
              <span className="text-[var(--color-text-secondary)]">plans/260206-biometric-auth/plan.md</span>
              {"\n"}
              <span className="text-[var(--color-success)]">✓</span> Code → Test → Fix → Review — <span className="text-[var(--color-success)]">All passed</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
