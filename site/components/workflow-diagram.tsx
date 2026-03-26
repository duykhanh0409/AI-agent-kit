const steps = [
  {
    cmd: "/brainstorm",
    label: "Ideate",
    desc: "Debate solutions & trade-offs",
    icon: "💡",
  },
  {
    cmd: "/plan",
    label: "Plan",
    desc: "Create implementation plan",
    icon: "📋",
  },
  {
    cmd: "/cook",
    label: "Execute",
    desc: "Code → Test → Fix → Review",
    icon: "🔨",
  },
  {
    cmd: "/git-cm",
    label: "Commit",
    desc: "Conventional commit message",
    icon: "✅",
  },
  {
    cmd: "/git-pr",
    label: "Ship",
    desc: "Create pull request",
    icon: "🚀",
  },
];

export function WorkflowDiagram() {
  return (
    <section className="py-20 bg-[var(--color-bg-secondary)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold">
          From Idea to Shipped Code
        </h2>
        <p className="mt-3 text-center text-[var(--color-text-secondary)]">
          A streamlined workflow powered by specialized agents
        </p>

        <div className="mt-12 flex flex-col items-center gap-0 sm:flex-row sm:justify-center sm:gap-0">
          {steps.map((step, i) => (
            <div key={step.cmd} className="flex items-center">
              <div className="flex flex-col items-center text-center w-36">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-bg-card)] border border-[var(--color-border)] text-2xl shadow-sm">
                  {step.icon}
                </div>
                <code className="mt-3 text-sm font-semibold text-[var(--color-accent)]">
                  {step.cmd}
                </code>
                <p className="mt-1 text-xs text-[var(--color-text-muted)] leading-tight">
                  {step.desc}
                </p>
              </div>
              {i < steps.length - 1 && (
                <svg className="mx-1 h-5 w-5 shrink-0 text-[var(--color-text-muted)] hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
