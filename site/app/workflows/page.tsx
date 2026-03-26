"use client";

import { useState } from "react";

/* ─── Badge component ─── */
function Badge({ label, color }: { label: string; color: string }) {
  const colors: Record<string, string> = {
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
    yellow: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
    red: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
    blue: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  };
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[color] ?? colors.blue}`}>
      {label}
    </span>
  );
}

/* ─── Step component ─── */
function Step({ num, command, description }: { num: number; command: string; description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-xs font-bold text-white">
          {num}
        </span>
        <div className="mt-1 h-full w-px bg-[var(--color-border)]" />
      </div>
      <div className="pb-6">
        <code className="text-sm font-semibold text-[var(--color-accent)]">{command}</code>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{description}</p>
      </div>
    </div>
  );
}

/* ─── Workflow card component ─── */
interface WorkflowCardProps {
  title: string;
  description: string;
  difficulty: string;
  difficultyColor: string;
  duration: string;
  stepCount: number;
  steps: { command: string; description: string }[];
  expanded?: boolean;
  onToggle: () => void;
}

function WorkflowCard({ title, description, difficulty, difficultyColor, duration, stepCount, steps, expanded, onToggle }: WorkflowCardProps) {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] overflow-hidden hover:shadow-md transition-shadow">
      <button onClick={onToggle} className="w-full text-left p-6">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge label={difficulty} color={difficultyColor} />
          <span className="text-xs text-[var(--color-text-muted)]">{duration}</span>
          <span className="text-xs text-[var(--color-text-muted)]">&middot;</span>
          <span className="text-xs text-[var(--color-text-muted)]">{stepCount} steps</span>
        </div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{description}</p>
        <div className="mt-3 flex items-center gap-1 text-xs text-[var(--color-accent)]">
          {expanded ? "Hide steps" : "Show steps"}
          <svg className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)] px-6 py-5">
          {steps.map((step, i) => (
            <Step key={i} num={i + 1} command={step.command} description={step.description} />
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Data ─── */
const workflows = [
  {
    title: "Build a New Feature",
    description: "From vague idea to shipped code — the full development cycle with AI-powered agents.",
    difficulty: "Beginner",
    difficultyColor: "green",
    duration: "~15-30 min",
    steps: [
      { command: "/brainstorm \"Add biometric auth\"", description: "Debate solutions, evaluate trade-offs with AI agents. Outputs a consensus report." },
      { command: "/plan biometric-auth", description: "Create detailed implementation plan with phases, architecture, and success criteria." },
      { command: "/cook plans/260206-biometric-auth/plan.md", description: "Execute plan end-to-end: code → test → fix (auto-loop) → code review." },
      { command: "/git-cm", description: "Create a conventional commit with a clean, professional message." },
      { command: "/git-pr", description: "Push branch and create a pull request with summary and test plan." },
    ],
  },
  {
    title: "Fix a Bug",
    description: "Quick diagnosis and fix cycle — from bug report to verified commit.",
    difficulty: "Beginner",
    difficultyColor: "green",
    duration: "~5-15 min",
    steps: [
      { command: "/debug <issue>", description: "Analyze logs, trace call stack, identify root cause with systematic debugging." },
      { command: "/fix <issue>", description: "Apply targeted fix. Use /fix-fast for obvious bugs, /fix-hard for complex ones." },
      { command: "/test", description: "Run test suite (XCTest/JUnit) to verify the fix and catch regressions." },
      { command: "/git-cm", description: "Commit the fix with a descriptive conventional commit message." },
    ],
  },
  {
    title: "Start a New Project",
    description: "Initialize documentation and set up your project for AI-assisted development.",
    difficulty: "Beginner",
    difficultyColor: "green",
    duration: "~5 min",
    steps: [
      { command: "node bin/install.cjs --ai-platform claude --platform both -y", description: "Install the kit — symlinks skills, commands, agents into your Claude Code environment." },
      { command: "/docs-init", description: "Analyze codebase and generate project-overview-pdr.md, codebase-summary.md, system-architecture.md, code-standards.md." },
    ],
  },
  {
    title: "Cook with Auto Mode",
    description: "Full autonomous execution — skips review gates when quality score is high enough.",
    difficulty: "Intermediate",
    difficultyColor: "yellow",
    duration: "~10-20 min",
    steps: [
      { command: "/cook plans/my-plan/plan.md --auto", description: "Auto-approve steps when code review score >= 9.5 and 0 critical issues." },
    ],
  },
  {
    title: "Parallel Feature Development",
    description: "Execute multiple independent phases simultaneously for faster delivery.",
    difficulty: "Advanced",
    difficultyColor: "red",
    duration: "~20-40 min",
    steps: [
      { command: "/plan-hard my-complex-feature", description: "Create a detailed plan with parallel-executable phase groups." },
      { command: "/cook plans/my-feature/plan.md --parallel", description: "Spawn multiple agents to implement independent phases concurrently." },
      { command: "/test", description: "Run full test suite to verify all parallel work integrates correctly." },
      { command: "/review-codebase-parallel", description: "Multi-agent code review with edge case detection across all changed files." },
    ],
  },
  {
    title: "CI/CD Pipeline Fix",
    description: "Diagnose and fix failing GitHub Actions or CI/CD pipelines.",
    difficulty: "Intermediate",
    difficultyColor: "yellow",
    duration: "~10-20 min",
    steps: [
      { command: "/fix-ci", description: "Analyze CI logs, identify failure root cause, and apply targeted fix." },
      { command: "/test", description: "Run tests locally to verify the fix before pushing." },
      { command: "/git-cp", description: "Commit and push the fix to trigger a new CI run." },
    ],
  },
];

/* ─── Cook modes table ─── */
const cookModes = [
  { mode: "/cook", flags: "—", research: true, testing: true, gates: "User approval", progression: "One at a time" },
  { mode: "/cook --auto", flags: "--auto", research: true, testing: true, gates: "Auto if score>=9.5", progression: "All at once" },
  { mode: "/cook --fast", flags: "--fast", research: false, testing: true, gates: "User approval", progression: "One at a time" },
  { mode: "/cook --parallel", flags: "--parallel", research: false, testing: true, gates: "User approval", progression: "Parallel groups" },
  { mode: "/cook --no-test", flags: "--no-test", research: true, testing: false, gates: "User approval", progression: "One at a time" },
];

/* ─── Main page ─── */
export default function WorkflowsPage() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Workflow Recipes</h1>
      <p className="mt-2 text-[var(--color-text-secondary)]">
        Ready-to-use command sequences for common development tasks
      </p>

      {/* Workflow cards */}
      <div className="mt-10 space-y-4">
        {workflows.map((wf, i) => (
          <WorkflowCard
            key={wf.title}
            {...wf}
            stepCount={wf.steps.length}
            expanded={expandedIdx === i}
            onToggle={() => setExpandedIdx(expandedIdx === i ? null : i)}
          />
        ))}
      </div>

      {/* Cook modes reference */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold">Cook Modes Reference</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Different execution modes for <code className="text-[var(--color-accent)]">/cook</code> based on your needs
        </p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-left">
                <th className="pb-3 pr-4 font-semibold">Mode</th>
                <th className="pb-3 pr-4 font-semibold text-center">Research</th>
                <th className="pb-3 pr-4 font-semibold text-center">Testing</th>
                <th className="pb-3 pr-4 font-semibold">Review Gates</th>
                <th className="pb-3 font-semibold">Progression</th>
              </tr>
            </thead>
            <tbody>
              {cookModes.map((m) => (
                <tr key={m.mode} className="border-b border-[var(--color-border)]">
                  <td className="py-3 pr-4">
                    <code className="text-[var(--color-accent)] font-medium text-xs">{m.mode}</code>
                  </td>
                  <td className="py-3 pr-4 text-center">{m.research ? "Yes" : "—"}</td>
                  <td className="py-3 pr-4 text-center">{m.testing ? "Yes" : "—"}</td>
                  <td className="py-3 pr-4 text-[var(--color-text-secondary)]">{m.gates}</td>
                  <td className="py-3 text-[var(--color-text-secondary)]">{m.progression}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Command variants */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold">Command Variants</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Most commands have variants for different complexity levels
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[
            {
              base: "/fix",
              variants: [
                { name: "/fix-fast", desc: "Simple, obvious bugs" },
                { name: "/fix-hard", desc: "Complex, multi-file issues" },
                { name: "/fix-parallel", desc: "Multiple independent fixes" },
                { name: "/fix-ui", desc: "UI/layout specific" },
                { name: "/fix-ci", desc: "CI/CD pipeline failures" },
              ],
            },
            {
              base: "/plan",
              variants: [
                { name: "/plan-fast", desc: "Skip research, quick plan" },
                { name: "/plan-hard", desc: "Deep research + detailed plan" },
                { name: "/plan-validate", desc: "Critical questions interview" },
              ],
            },
            {
              base: "/cook",
              variants: [
                { name: "/cook-auto", desc: "Auto-approve all steps" },
                { name: "/cook-auto-fast", desc: "Auto + skip research" },
                { name: "/cook-auto-parallel", desc: "Auto + parallel execution" },
              ],
            },
            {
              base: "/code",
              variants: [
                { name: "/code-auto", desc: "Auto-approve implementation" },
                { name: "/code-parallel", desc: "Multi-agent coding" },
                { name: "/code-no-test", desc: "Skip testing step" },
              ],
            },
          ].map((group) => (
            <div key={group.base} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5">
              <code className="text-lg font-bold text-[var(--color-accent)]">{group.base}</code>
              <div className="mt-3 space-y-2">
                {group.variants.map((v) => (
                  <div key={v.name} className="flex items-start gap-2">
                    <code className="shrink-0 rounded-md bg-[var(--color-code-bg)] px-1.5 py-0.5 text-xs text-[var(--color-text)]">{v.name}</code>
                    <span className="text-xs text-[var(--color-text-muted)]">{v.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Entry point decision guide */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold">Which Entry Point?</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Choose the right starting command based on your situation
        </p>
        <div className="mt-6 space-y-3">
          {[
            { cmd: "/brainstorm", icon: "💡", when: "Vague idea", desc: "Unsure about approach, need to debate trade-offs and evaluate options" },
            { cmd: "/plan", icon: "📋", when: "Clear task", desc: "Know what to build, need a structured implementation plan with phases" },
            { cmd: "/cook", icon: "🔨", when: "Have a plan", desc: "Plan file exists, ready for automated code → test → fix → review cycle" },
            { cmd: "/fix", icon: "🔧", when: "Bug reported", desc: "Need to quickly diagnose and fix an issue, with test verification" },
            { cmd: "/debug", icon: "🔍", when: "Complex issue", desc: "Need deep investigation before fixing — logs, profiling, root cause analysis" },
          ].map((e) => (
            <div key={e.cmd} className="flex items-start gap-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 hover:shadow-sm transition-shadow">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-light)] text-lg">
                {e.icon}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <code className="text-sm font-semibold text-[var(--color-accent)]">{e.cmd}</code>
                  <Badge label={e.when} color="blue" />
                </div>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
