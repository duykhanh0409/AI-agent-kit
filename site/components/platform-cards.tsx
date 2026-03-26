const platforms = [
  {
    name: "Claude Code",
    status: "Full Support",
    features: "Skills, commands, hooks, agents",
    color: "var(--color-accent)",
  },
  {
    name: "Codex CLI",
    status: "Full Support",
    features: "Skills via profiles, workflows",
    color: "#10b981",
  },
  {
    name: "Google Antigravity",
    status: "Full Support",
    features: "Skills, workflows, auto-execute",
    color: "#f59e0b",
  },
];

const mobileStats = [
  { platform: "iOS Native", skills: 17, agents: 7, commands: 15 },
  { platform: "Android Native", skills: 10, agents: 6, commands: 15 },
  { platform: "Shared", skills: 3, agents: 2, commands: 29 },
];

export function PlatformCards() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="text-center text-3xl font-bold">Platform Support</h2>
        <p className="mt-3 text-center text-[var(--color-text-secondary)]">
          Works with your preferred AI coding assistant
        </p>

        {/* AI Platform cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {platforms.map((p) => (
            <div
              key={p.name}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <h3 className="text-lg font-semibold">{p.name}</h3>
              </div>
              <span className="inline-block rounded-full bg-[var(--color-accent-light)] px-3 py-0.5 text-xs font-medium text-[var(--color-accent)]">
                {p.status}
              </span>
              <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
                {p.features}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile stats */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {mobileStats.map((s) => (
            <div
              key={s.platform}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 text-center"
            >
              <h3 className="font-semibold text-lg mb-4">{s.platform}</h3>
              <div className="flex justify-center gap-6 text-sm">
                <div>
                  <div className="text-2xl font-bold text-[var(--color-accent)]">{s.skills}</div>
                  <div className="text-[var(--color-text-muted)]">Skills</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--color-accent)]">{s.agents}</div>
                  <div className="text-[var(--color-text-muted)]">Agents</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[var(--color-accent)]">{s.commands}</div>
                  <div className="text-[var(--color-text-muted)]">Commands</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
