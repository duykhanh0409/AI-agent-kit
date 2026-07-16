# ios-copilot-kit

GitHub Copilot customization kit for iOS teams using VS Code.

This repository packages the team's iOS development workflow as Copilot-native customizations:

- AI governance rules
- project instructions
- scoped instructions
- slash-command prompt files
- custom agents
- iOS skills
- installer/uninstaller scripts

It is intentionally **iOS-only**. Android, Claude Code, Codex CLI, and Antigravity content from the previous multi-platform kit has been removed from the active structure.

The kit also carries a selectable company policy layer. It keeps the old workflow rhythm, but guides Copilot toward the team's current iOS architecture: Clean MVVM + Router + DI Container, protocol-backed UseCases/Repositories, explicit navigation through Router, and app-specific security/testing guardrails.

## Why This Exists

The old workflow was:

```text
/brainstorm -> /plan -> /cook -> /review
```

That workflow is still the core idea, but GitHub Copilot uses different customization syntax from Claude Code and Codex. This repo adapts the workflow to Copilot's native format:

| Old Concept | Copilot Concept |
| --- | --- |
| Claude command markdown | `.github/prompts/*.prompt.md` |
| Claude agents | `.github/agents/*.agent.md` |
| Shared/iOS rules | `.github/copilot-instructions.md` and `.github/instructions/*.instructions.md` |
| iOS skills | `.github/skills/*/SKILL.md` |
| `$ARGUMENTS` | `${input:name:placeholder}` |
| `AskUserQuestion` | `vscode/askQuestion` or a direct chat question |
| Claude hook context | explicit prompt instructions |
| Claude `model: opus/sonnet/haiku` | Copilot `model` frontmatter |

## Company Rule Layer

When this kit is installed into a company iOS app, Copilot should follow the app's current team rules before generic iOS advice.

The selected baseline is:

```text
View / ViewController
  -> ViewModel
  -> UseCase
  -> Repository
  -> DataSource

Router owns navigation.
DI Container assembles concrete dependencies.
```

Key rules encoded in the kit:

- View/ViewController handles UI setup, layout, state observation, user-action forwarding, and alerts only.
- View/ViewController should not contain business logic, direct API calls, `Singleton.*` access, or direct navigation for screen transitions.
- ViewModel is `@MainActor`, calls UseCases only, emits one-way `AsyncStream<Output>` events, and does not store Router references.
- UseCases are protocol-backed and have one responsibility.
- Repositories are protocol-backed, stateless where possible, and map response data into domain entities.
- Router owns navigation through a route handler such as `handle(_ route:)`.
- DI Container is the normal place for concrete dependency assembly.
- API specs, Figma/design specs, ADRs, PR templates, CODEOWNERS, and existing feature folders are treated as source of truth when present.

The rules are deliberately written as reusable company guidance, not copied verbatim from a single app. If the target repository has more specific docs, keep those docs as the authority and adjust this kit during install/review.

## Requirements

- VS Code
- GitHub Copilot Chat
- Xcode and Command Line Tools
- Node.js 18+ for installer/tests
- Optional, depending on the target app:
  - SwiftLint
  - Fastlane
  - CocoaPods
  - Swift Package Manager

## Project Structure

```text
ios-copilot-kit/
├── AGENTS.md
├── .github/
│   ├── copilot-instructions.md
│   ├── instructions/
│   │   ├── ios.instructions.md
│   │   ├── planning.instructions.md
│   │   └── testing.instructions.md
│   ├── prompts/
│   │   ├── brainstorm.prompt.md
│   │   ├── plan.prompt.md
│   │   ├── cook.prompt.md
│   │   ├── fix.prompt.md
│   │   └── review.prompt.md
│   ├── agents/
│   │   ├── ios-planner.agent.md
│   │   ├── ios-developer.agent.md
│   │   ├── ios-tester.agent.md
│   │   ├── ios-reviewer.agent.md
│   │   └── ios-build-doctor.agent.md
│   ├── skills/
│   │   ├── accessibility/
│   │   ├── app-store-submission/
│   │   ├── cocoapods-management/
│   │   ├── core-data-realm/
│   │   ├── fastlane-automation/
│   │   ├── ios-architecture/
│   │   ├── ios-debugging/
│   │   ├── ios-security/
│   │   ├── ios-testing/
│   │   ├── networking-layer/
│   │   ├── spm-management/
│   │   ├── swift-patterns/
│   │   ├── swiftui-components/
│   │   ├── uikit-patterns/
│   │   └── xcode-build/
│   └── workflows/
│       ├── test.yml
│       └── publish.yml
├── bin/
│   ├── install.cjs
│   └── uninstall.cjs
├── tests/
│   ├── test-agents.sh
│   ├── test-commands.sh
│   ├── test-installer.sh
│   ├── test-skills.sh
│   └── test-structure.sh
├── CHANGELOG.md
├── MIGRATION.md
├── package.json
└── README.md
```

## Layer Responsibilities

| Layer | Location | Loaded By | Purpose |
| --- | --- | --- | --- |
| AI governance | `AGENTS.md` | Copilot/custom agents that read repo guidance | Top-level company/team guardrails and restricted changes |
| Always-on instructions | `.github/copilot-instructions.md` | Copilot automatically | Baseline iOS workflow, safety rules, delivery bar |
| Scoped instructions | `.github/instructions/*.instructions.md` | Copilot based on `applyTo` | Swift, testing, and planning rules |
| Prompt files | `.github/prompts/*.prompt.md` | Slash commands in Copilot Chat | Repeatable workflows like `/brainstorm`, `/plan`, `/cook` |
| Custom agents | `.github/agents/*.agent.md` | Agent picker / prompt `agent` field | Role-specific behavior and tool scope |
| Skills | `.github/skills/*/SKILL.md` | Copilot skill discovery | Reusable iOS domain knowledge |
| Installer | `bin/install.cjs` | CLI | Copy kit artifacts into an iOS app repo |
| Tests | `tests/*.sh` | `npm test` | Validate repo structure and Copilot files |

## GitHub Copilot Syntax Notes

### Prompt Files

Prompt files live in:

```text
.github/prompts/*.prompt.md
```

They can be invoked in Copilot Chat as slash commands:

```text
/brainstorm
/plan
/cook
/fix
/review
```

Prompt frontmatter uses Copilot fields:

```yaml
---
name: "brainstorm"
description: "Brainstorm iOS solutions before planning."
argument-hint: "[topic/idea]"
agent: "agent"
model: "Claude Opus"
tools: ["search/codebase", "search/usages", "vscode/askQuestion"]
---
```

Important differences from Claude Code:

- Use `${input:topic:Question}` instead of `$ARGUMENTS`.
- Use `vscode/askQuestion` instead of `AskUserQuestion`.
- Use `agent`, `tools`, and custom agents instead of Claude `Task subagent_type`.
- Use `model` in frontmatter to pin a task to a preferred Copilot model.
- Do not rely on Claude hook-injected context.

### Custom Agents

Custom agents live in:

```text
.github/agents/*.agent.md
```

They define role, tool access, and optional handoffs:

```yaml
---
name: "ios-planner"
description: "Plans iOS features with architecture, phases, ownership boundaries, and validation gates."
tools: ["search/codebase", "search/usages", "vscode/askQuestion"]
model: ["Claude Opus", "Claude Sonnet"]
handoffs:
  - label: "Cook Approved Plan"
    agent: "agent"
    prompt: "Run /cook for the approved plan and execute phases one by one."
    send: false
    model: "Claude Sonnet"
---
```

### Model Routing

Copilot supports `model` in prompt and custom agent frontmatter. For custom agents, `model` can be a prioritized list; VS Code tries each model in order until an available model is found. Handoffs can also specify a `model` using a qualified name such as `Claude Sonnet`.

This kit is Anthropic-first by default:

| Workflow Area | Preferred Model | Why |
| --- | --- | --- |
| `/brainstorm` | `Claude Opus` | high-reasoning ideation and trade-off analysis |
| `/plan` / `ios-planner` | `Claude Opus`, fallback `Claude Sonnet` | architecture and phase planning need deeper reasoning |
| `/cook` / `ios-developer` | `Claude Sonnet`, fallback `Claude Haiku` | balanced coding quality, speed, and cost |
| `ios-tester` | `Claude Haiku`, fallback `Claude Sonnet` | fast, cheaper test authoring and verification loops |
| `/fix` / `ios-build-doctor` | `Claude Sonnet`, fallback `Claude Haiku` | strong debugging without defaulting to the most expensive model |
| `/review` / `ios-reviewer` | `Claude Opus`, fallback `Claude Sonnet` | review benefits from deeper reasoning and risk detection |

If your organization's Copilot model picker uses different display names, update the `model` values in:

```text
.github/prompts/*.prompt.md
.github/agents/*.agent.md
```

Keep the routing intent the same: Opus for planning/review, Sonnet for coding/debugging, Haiku for cheaper test/support loops.

### Skills

Skills live in:

```text
.github/skills/{skill-name}/SKILL.md
```

The skill `name` should match its folder name. For example:

```text
.github/skills/xcode-build/SKILL.md
```

```yaml
---
name: xcode-build
description: ...
---
```

## Core Workflow

### Feature Flow

Use this when building a new feature or making a meaningful product/architecture change:

```text
/brainstorm <idea>
  -> clarify scope
  -> scout the codebase
  -> evaluate options
  -> choose direction
  -> optionally write brainstorm report

/plan <feature>
  -> create plans/{YYMMDD-HHMM-slug}/plan.md
  -> create phase-XX-*.md files
  -> verify app/company rules, ADRs, API specs, and design specs
  -> define ownership boundaries
  -> define validation strategy

/cook <plan-path>
  -> read approved plan
  -> preserve Clean MVVM + Router + DI boundaries
  -> implement phase by phase
  -> build/test/fix loop
  -> final review

/review <diff or branch>
  -> inspect correctness, company architecture, safety, tests, accessibility
```

### Bug Flow

Use this for build errors, failing tests, CI issues, crashes, and focused bugs:

```text
/fix <issue or failing command>
  -> classify issue
  -> reproduce or inspect
  -> identify root cause
  -> make narrow fix
  -> add regression coverage when practical
  -> verify

/review <fix diff>
  -> confirm the fix does not introduce regressions
```

## Prompt Files

| Prompt | File | Purpose |
| --- | --- | --- |
| `/brainstorm` | `.github/prompts/brainstorm.prompt.md` | Pre-planning ideation, codebase scout, option debate, consensus, report |
| `/plan` | `.github/prompts/plan.prompt.md` | Create `plan.md` and phase files with ownership and validation |
| `/cook` | `.github/prompts/cook.prompt.md` | Execute an approved plan through code, tests, fixes, and review |
| `/fix` | `.github/prompts/fix.prompt.md` | Diagnose and fix a focused iOS issue |
| `/review` | `.github/prompts/review.prompt.md` | Review iOS diffs with findings-first format |

## Custom Agents

| Agent | File | Responsibility |
| --- | --- | --- |
| `ios-planner` | `.github/agents/ios-planner.agent.md` | Creates phase-based implementation plans |
| `ios-developer` | `.github/agents/ios-developer.agent.md` | Implements approved Swift/iOS phases |
| `ios-tester` | `.github/agents/ios-tester.agent.md` | Adds and runs XCTest/XCUITest coverage |
| `ios-reviewer` | `.github/agents/ios-reviewer.agent.md` | Reviews correctness, architecture, security, accessibility, tests |
| `ios-build-doctor` | `.github/agents/ios-build-doctor.agent.md` | Diagnoses Xcode, signing, dependency, SwiftLint, and CI failures |

## Included Skills

| Skill | Purpose |
| --- | --- |
| `accessibility` | VoiceOver, Dynamic Type, contrast, accessibility checks |
| `app-store-submission` | App Store Connect, metadata, screenshots, review readiness |
| `cocoapods-management` | Podfile, pod install/update, CocoaPods troubleshooting |
| `core-data-realm` | Core Data, Realm, persistence and migrations |
| `fastlane-automation` | Fastlane lanes, signing, TestFlight/App Store automation |
| `ios-architecture` | MVVM, Clean Architecture, Coordinator, modular design |
| `ios-debugging` | LLDB, Instruments, crash logs, memory/performance debugging |
| `ios-security` | Keychain, secure storage, encryption, certificate pinning |
| `ios-testing` | XCTest, XCUITest, mocks, async tests, UI tests |
| `networking-layer` | URLSession, API clients, retries, error mapping |
| `spm-management` | Swift Package Manager dependencies and Package.swift |
| `swift-patterns` | Swift idioms, optionals, protocols, concurrency |
| `swiftui-components` | SwiftUI layout, state, modifiers, previews |
| `uikit-patterns` | UIKit, Auto Layout, view controller lifecycle, delegation |
| `xcode-build` | Xcode projects, schemes, build configs, signing diagnostics |

## Plan Artifacts

Feature plans are created under:

```text
plans/{YYMMDD-HHMM-slug}/
├── plan.md
├── phase-01-{name}.md
├── phase-02-{name}.md
└── reports/
    └── brainstorm-{slug}.md
```

### `plan.md`

Should include:

- summary
- context
- assumptions
- open questions
- phase table
- dependencies
- risks
- validation strategy
- handoff to `/cook`

### Phase Files

Each `phase-XX-{name}.md` should include:

- overview
- functional and non-functional requirements
- architecture notes
- related code files
- ownership boundaries
- implementation steps
- tests
- todo checklist
- success criteria
- risk assessment

## Install Into an iOS App

From this kit repo:

```bash
node bin/install.cjs --target /path/to/YourIOSApp -y
```

The installer copies:

```text
AGENTS.md
.github/copilot-instructions.md
.github/instructions/*
.github/prompts/*
.github/agents/*
.github/skills/*
```

It writes a manifest:

```text
.ios-copilot-kit.json
```

It backs up overwritten paths with:

```text
.ios-copilot-backup
```

## Uninstall From an iOS App

```bash
node bin/uninstall.cjs --target /path/to/YourIOSApp
```

The uninstaller removes only paths recorded in `.ios-copilot-kit.json`. Backup files are left untouched.

## Direct Copy Option

You can also copy `.github/` manually into an iOS repo.

Use manual copy when:

- the team wants to review each file before adopting it
- the target repo already has Copilot customizations
- you want to merge instructions instead of overwrite

Use the installer when:

- the target repo has no existing Copilot setup
- you want repeatable updates
- you want uninstall support via manifest

## Development

Install dependencies if needed:

```bash
npm install
```

Run all checks:

```bash
npm test
```

Run individual checks:

```bash
npm run test:structure
npm run test:prompts
npm run test:agents
npm run test:skills
npm run test:installer
```

## Test Coverage

The test suite validates:

- `AGENTS.md` governance file exists
- required `.github` directories exist
- all prompt files exist and have matching names
- all custom agents exist and have required metadata
- all iOS skills exist and skill names match folders
- no extra/legacy skills leak into `.github/skills`
- installer and uninstaller syntax
- install/uninstall behavior in a temporary directory

## Customization Guide

### Add a Prompt

1. Create `.github/prompts/{name}.prompt.md`.
2. Add `name`, `description`, `argument-hint`, `agent`, and `tools`.
3. Add workflow steps and output expectations.
4. Update `tests/test-commands.sh`.
5. Update this README.

### Add an Agent

1. Create `.github/agents/{name}.agent.md`.
2. Add `name`, `description`, `tools`, and optional `handoffs`.
3. Keep the body role-specific.
4. Update `tests/test-agents.sh`.
5. Update this README.

### Add a Skill

1. Create `.github/skills/{skill-name}/SKILL.md`.
2. Ensure frontmatter has `name: {skill-name}`.
3. Add only iOS-relevant references/scripts.
4. Update `tests/test-skills.sh`.
5. Update this README.

## Design Principles

- iOS-only by default.
- Company architecture and repo-specific rules beat generic iOS advice.
- Keep workflow explicit and reviewable.
- Preserve the old `brainstorm -> plan -> cook -> review` rhythm.
- Prefer Copilot-native syntax over compatibility shims.
- Make prompts detailed enough to encode team process, not just short reminders.
- Keep agents role-specific.
- Keep skills domain-specific and reusable.
- Do not hide build/test failures.
- Do not weaken tests to pass CI.
- Do not introduce Android or non-iOS setup into this kit.

## Migration Summary

This repo used to be a multi-platform agentic kit. It is now a focused Copilot kit for iOS teams.

Removed from the active structure:

- Android commands, agents, rules, and skills
- Claude Code commands, hooks, statusline, output styles
- Codex CLI profiles
- Antigravity workflows
- legacy docs site

See [MIGRATION.md](./MIGRATION.md) for concept mapping from the old kit to this Copilot-native layout.

## References

- [VS Code Agent Customization Overview](https://code.visualstudio.com/docs/agent-customization/overview)
- [Custom Instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions)
- [Prompt Files](https://code.visualstudio.com/docs/agent-customization/prompt-files)
- [Custom Agents](https://code.visualstudio.com/docs/agent-customization/custom-agents)
- [Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
