# Copilot Usage Guide

> How to use this repository as a VS Code / GitHub Copilot agentic harness for iOS development.

---

## 1. Mental Model

This repo packages a Claude-style agentic workflow into VS Code Copilot customizations.

In Claude, the main entry points were slash commands such as `/brainstorm`, `/plan`, and `/cook`.
In Copilot, those commands are represented as prompt files in:

```text
.github/prompts/
```

Copilot also loads supporting harness pieces from:

```text
.github/agents/        # Custom agents / personas
.github/skills/        # Domain skills and references
.github/instructions/  # Always-on or scoped project instructions
.github/hooks/         # Preview hook layer for guardrails and context
```

For user-level installation, the exporter can also write to:

```text
~/.copilot/agents/
~/.copilot/skills/
~/.copilot/instructions/
~/.copilot/hooks/
```

Workspace-level `.github/` files are the preferred portable setup when you want to commit the harness and reuse it at another company.

---

## 2. Setup

### Project-level setup

Use this when you want the repo to carry the harness with it.

```bash
npm run export:copilot-harness:project
```

This generates or updates:

```text
.github/agents
.github/skills
.github/instructions
.github/prompts
.github/hooks
```

Commit these generated files when you want a clone of the repo to work out of the box in VS Code.

### Install into another app workspace

Use this when the harness repo is separate from the iOS app repo you are editing in VS Code.

```bash
node /path/to/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs \
  --workspace /path/to/YourIOSApp \
  --skills-pack ios
```

Example:

```bash
node /Users/khanhnguyen/Documents/Project_IOS/TruckerPath/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs \
  --workspace /Users/khanhnguyen/Documents/Project_IOS/TradeProjectWithCopilot \
  --skills-pack ios
```

This writes the Copilot harness into the target app repo:

```text
/path/to/YourIOSApp/.github/agents
/path/to/YourIOSApp/.github/skills
/path/to/YourIOSApp/.github/instructions
/path/to/YourIOSApp/.github/prompts
/path/to/YourIOSApp/.github/hooks
```

This is the command to use when starting at a new company with a new project. Exporting into the harness repo itself is not enough if VS Code is opened on a different app workspace.

### User-level setup

Use this when you want the harness available globally on your machine.

```bash
npm run export:copilot-harness:user
```

This exports agents, skills, instructions, and hooks to `~/.copilot/`.

Note: Copilot prompt files are best kept at workspace level in `.github/prompts/`, because user prompt locations are profile-specific in VS Code.

For company projects, prefer workspace-level export over user-level export. If the same agent exists in both workspace and user scopes, Copilot can show duplicates and may use stale user-level instructions.

To remove user-level harness customizations after backing them up:

```bash
node /path/to/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs --clean-user
```

This moves these folders into `~/.copilot/backups/{timestamp}/`:

```text
~/.copilot/agents
~/.copilot/skills
~/.copilot/instructions
~/.copilot/hooks
```

It does not remove `~/.copilot/ide`.

### Verify

Run:

```bash
npm test
```

Then reload VS Code and open:

```text
Agent Customizations
```

You should see the project agents, skills, instructions, prompts, and hooks.

---

## 3. How To Call Commands

In Copilot Chat or Copilot CLI inside VS Code, type `/` and select the prompt command.

Examples:

```text
/brainstorm Add offline route caching
/plan Add offline route caching
/cook plans/260612-0000-offline-route-caching/plan.md
/ios-build
/ios-test
/redteam Review the agent workflow for prompt injection and tool abuse risks
```

If a command does not appear immediately:

1. Reload VS Code.
2. Confirm the file exists in `.github/prompts/*.prompt.md`.
3. Check that the prompt frontmatter has a `name`.
4. Restart the Copilot session.

---

## 4. Planning Mode Safety

Planning commands must not implement code.

The generated `/brainstorm` and `/plan*` prompts are planning-only:

```text
/brainstorm  -> markdown report only
/plan        -> markdown plan only
/cook        -> implementation
/code        -> implementation
```

`/brainstorm` must create a deep architecture decision report, not a short options summary. A good brainstorm report includes:

- Executive summary
- Goals, non-goals, assumptions, constraints
- Existing project context
- Functional and non-functional requirements
- 3+ architecture/workflow candidates
- Text diagrams
- Decision matrix
- Recommended approach and fallback
- Proposed architecture overview
- Proposed file/module direction
- Implementation strategy preview
- Validation strategy
- Open questions
- Next step to `/plan`

If the report only has `Problem`, `Notes`, `Questions`, and a few options, it is not complete enough for planning.

`/plan` and the `Planner` agent must create markdown files, not only answer in chat:

```text
plans/{YYMMDD-HHMM-slug}/plan.md
plans/{YYMMDD-HHMM-slug}/architecture.md
plans/{YYMMDD-HHMM-slug}/file-map.md
plans/{YYMMDD-HHMM-slug}/phase-XX-{name}.md
```

Prefer invoking `/plan <feature>` over manually selecting the Planner agent. Direct Planner agent usage is supported, but if it only returns a chat summary, reload VS Code or start a new Copilot chat so the latest `.github/agents/planner.agent.md` is loaded.

A plan is not ready for `/cook` if it only lists phases. Before implementation, verify:

- `architecture.md` explains pattern choice, component boundaries, data flow, state ownership, API/client boundary, UI composition, error/loading handling, and concurrency model when relevant.
- `architecture.md` includes code-shaped interface contracts and data model skeletons.
- `file-map.md` lists every new file, every existing file to modify, files that must stay thin, each file's responsibility, main types, dependencies, phase owner, and rough size budget.
- Phase files name new files, existing files to modify, files not to grow, implementation blueprint, code skeletons/pseudocode, edge cases, implementation steps, and build-only validation.
- Phase files include chunk/task breakdowns with concrete file paths and code previews for non-trivial implementation.
- App entry files such as `ContentView.swift` or `*App.swift` are thin hosts only unless the feature is intentionally tiny.

Planning markdown should not be artificially short. It should be detailed enough for a human to approve the implementation approach before `/cook`.

`plan.md` should be the master execution plan, similar to:

````markdown
# Feature Implementation Plan

> **For agentic workers:** REQUIRED: implement this plan chunk by chunk. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** ...

**Architecture:** ...

**Tech Stack:** Swift, UIKit, URLSession, build-only xcodebuild validation.

**Spec / Context:**
- Brainstorm report: `plans/reports/...`
- API docs: `...`

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `Features/OrderBook/OrderBookModels.swift` | Create | Domain and display models |
| `ContentView.swift` | Modify | Thin host only |

---

## Chunk 1: Models and Parser

### Task 1: Add order-book models

**Files:**
- Create: `Features/OrderBook/OrderBookModels.swift`

- [ ] **Step 1: Define side and level models**

  ```swift
  enum OrderBookSide {
      case bid
      case ask
  }
  ```

- [ ] **Step 2: Add display row model**

- [ ] **Step 3: Build-check**

  ```bash
  xcodebuild build -project <project>.xcodeproj -scheme <scheme> -configuration Debug
  ```
````

Good supporting phase format:

````markdown
## Implementation Chunks

### Chunk 1: Models and Parser

#### Task 1: Add order-book models

**Files:**
- Create: `Features/OrderBook/OrderBookModels.swift`

**Steps:**
1. Define `OrderBookSide`.
2. Define `OrderBookLevel`.
3. Define display row model for volume bars.

**Code Preview:**
```swift
enum OrderBookSide {
    case bid
    case ask
}

struct OrderBookLevel: Identifiable, Equatable {
    let id: Int64
    let side: OrderBookSide
    let price: Double
    let size: Int
}
```
````

For iOS features, prefer dedicated feature folders over one-file implementation:

```text
App/
  Features/
    FeatureName/
      FeatureViewController.swift
      FeatureViewModel.swift
      FeatureModels.swift
      FeatureService.swift
      FeatureParser.swift
```

For `/brainstorm`, expected writes are limited to:

```text
plans/
plans/reports/
docs/knowledge/
```

Do not accept source-code edits from Copilot during `/brainstorm` or `/plan`. If Copilot proposes code changes, undo them and continue with `/cook` only after the plan is approved.

Recommended mode:

| Workflow | Copilot mode |
|----------|--------------|
| `/brainstorm` | Manual/default approval |
| `/plan` | Manual/default approval |
| `/redteam` | Manual/default approval |
| `/cook` | Auto is acceptable after plan approval, but test/app launch still needs explicit approval |
| `/code` | Auto is acceptable for scoped implementation and build-only validation |

The harness also exports a `planning-only` hook that tries to block source-code edits during brainstorm/plan sessions. Hooks are a preview feature, so still review Copilot file changes before accepting.

When a feature includes external API docs, provide the URL once. Planner should fetch each unique URL at most once and summarize the relevant facts in the plan files. If Copilot repeatedly fetches the same URL, stop the run, reload VS Code, and verify the latest Planner agent has the `External URL Handling` section.

---

## 5. Implementation Validation Boundary

Implementation mode should catch compile/build errors without launching the app or running the full test suite.

Allowed during `/code` or implementation phases:

```bash
xcodebuild build -workspace <App>.xcworkspace -scheme <Scheme> -configuration Debug
xcodebuild build -project <App>.xcodeproj -scheme <Scheme> -configuration Debug
swift build
swiftlint
```

Not allowed unless explicitly requested:

```bash
xcodebuild test
xcrun simctl launch ...
open <app>
UI test runs
deploy/release commands
```

Use:

```text
/ios-build
```

for build-only compile validation, and:

```text
/ios-test
```

only when you actually want XCTest/XCUITest or test-file work.

The `build-test-boundary` hook asks for approval if an implementation agent tries to run `xcodebuild test` or launch simulator/app workflows.

---

## 6. Recommended iOS Workflow

### From vague idea to implementation

```text
/brainstorm <feature idea>
    ↓
/plan <approved direction>
    ↓
/cook <plan path>
    ↓
/ios-test
    ↓
/git-cm
    ↓
/git-pr
```

Use this when the feature is ambiguous, has product trade-offs, or needs architecture discussion first.

### From clear task to implementation

```text
/plan <task>
    ↓
/cook <plan path>
    ↓
/ios-test
    ↓
/git-cm
```

Use this when the scope is already clear.

### Fast bug fix

```text
/debug <issue>
    ↓
/ios-fix <issue>
    ↓
/ios-test
    ↓
/git-cm
```

Use this for defects where investigation matters before editing.

### Build/signing/deployment

```text
/ios-build
/ios-sign
/ios-deploy
```

These are routed toward iOS build, signing, Fastlane, and App Store release agents.

---

## 7. Command Groups

### Ideation and planning

| Command | Use when |
|---------|----------|
| `/brainstorm` | You need options, trade-off analysis, or product/architecture debate |
| `/plan` | You need a concrete implementation plan |
| `/plan-fast` | You need a lighter plan |
| `/plan-hard` | The task is complex or risky |
| `/plan-validate` | You want to validate an existing plan |

### Implementation

| Command | Use when |
|---------|----------|
| `/cook` | Execute a plan through code, test, fix, review |
| `/cook-auto` | More autonomous execution |
| `/cook-auto-fast` | Faster execution for low-risk tasks |
| `/cook-auto-parallel` | Parallelizable implementation/review work |
| `/code` | Implement scoped changes |
| `/code-auto` | More autonomous coding |
| `/code-no-test` | Coding only, when tests are intentionally deferred |
| `/code-parallel` | Split work across parallel implementation paths |

### iOS

| Command | Use when |
|---------|----------|
| `/ios-arch` | Architecture review or design |
| `/ios-build` | Xcode build issues |
| `/ios-test` | XCTest/XCUITest work |
| `/ios-lint` | SwiftLint or style validation |
| `/ios-fix` | General iOS bug fix |
| `/ios-fix-ui` | SwiftUI/UIKit UI issue |
| `/ios-fix-ci` | CI failure |
| `/ios-sign` | Signing, certificates, provisioning |
| `/ios-deploy` | Fastlane or App Store deployment |
| `/ios-preview` | UI preview or visual validation |

### Red team and assurance

| Command | Use when |
|---------|----------|
| `/redteam` | Review an agent workflow end to end |
| `/redteam-agent` | Review an agent persona or delegation chain |
| `/redteam-prompt` | Review prompt injection or instruction hierarchy risks |
| `/redteam-mcp` | Review tool/MCP abuse risks |
| `/redteam-report` | Turn findings into a report |
| `/harness-dry-run` | Simulate a workflow without real code changes |

### Git and docs

| Command | Use when |
|---------|----------|
| `/git-cm` | Create a commit message |
| `/git-pr` | Prepare a pull request |
| `/git-merge` | Merge workflow guidance |
| `/docs-init` | Initialize project docs |
| `/docs-update` | Update docs after changes |
| `/docs-summarize` | Summarize docs or repo state |

---

## 8. Agents

Agents are custom Copilot personas in:

```text
.github/agents/
```

The prompt commands route work to these agents through frontmatter such as:

```yaml
agent: "Planner"
```

Important agents:

| Agent | Role |
|-------|------|
| `Brainstormer` | Explore options before planning |
| `Planner` | Create implementation plans without editing code |
| `Developer` | Implement approved plans |
| `Tester` | Write/run tests and report evidence |
| `Code Reviewer` | Review diffs for bugs, regressions, security issues |
| `Harness Coordinator` | Coordinate plan, implementation, test, review, red team |
| `AI Red Teamer` | Adversarially assess prompts, tools, context, MCP, agent chains |
| `AI Safety Reviewer` | Verify red team findings were mitigated |
| `iOS Build Doctor` | Diagnose Xcode, signing, dependency, build failures |
| `iOS UI Builder` | Build SwiftUI/UIKit UI |
| `iOS Release Manager` | Fastlane, TestFlight, App Store release |

You can use agents directly from the Agent Customizations UI, but the best workflow is usually to call slash commands and let the prompt route to the right agent.

---

## 9. Skills

Skills are domain knowledge packs in:

```text
.github/skills/
```

Copilot loads skills when relevant to the task. You can also explicitly ask for a skill:

```text
Use the ios-architecture skill to review this plan.
Use the ai-red-team skill to assess this workflow.
Use the xcode-build skill to diagnose this build failure.
```

Core iOS skills include:

```text
xcode-build
ios-architecture
ios-testing
ios-debugging
ios-security
swift-patterns
swiftui-components
uikit-patterns
networking-layer
core-data-realm
spm-management
cocoapods-management
fastlane-automation
app-store-submission
accessibility
ui-ux-pro-max
```

Harness and shared skills include:

```text
agentic-engineering-kit
ai-red-team
brainstorm
skill-creator
find-skills
```

Rule of thumb:

```text
Command = workflow entry point
Agent   = who should do the job
Skill   = knowledge the agent should use
Hook    = background guardrail or context injection
```

---

## 10. Hooks

Copilot hooks live in:

```text
.github/hooks/
```

Current hooks:

| Hook | Event | Purpose |
|------|-------|---------|
| `security` | `PreToolUse` | Guard sensitive files and destructive commands |
| `context` | `SessionStart` | Inject harness/iOS project context |
| `audit` | `PreToolUse` | Write tool audit events to `.agentic/copilot/tool-audit.jsonl` |
| `post-edit` | `PostToolUse` | Remind Copilot to run iOS tests/build/lint after Swift edits |
| `build-test-boundary` | `PreToolUse` | Ask before `xcodebuild test` or app launch from implementation mode |

Hooks are a preview capability in VS Code. If they do not appear:

1. Reload VS Code.
2. Check Agent Customizations > Hooks.
3. Confirm `.github/hooks/*.json` exists.
4. Check whether your organization disables hooks.

### Troubleshooting: hook script not found

If Copilot shows an error like:

```text
Error: Cannot find module '/path/to/YourIOSApp/.github/hooks/scripts/session-context.cjs'
```

the target app workspace is missing generated hook scripts. This usually means the harness was exported into the kit repo, but VS Code is opened on a different app repo.

Fix it by exporting directly into the app workspace:

```bash
node /path/to/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs \
  --workspace /path/to/YourIOSApp \
  --skills-pack ios
```

Then verify:

```bash
ls /path/to/YourIOSApp/.github/hooks/scripts
```

You should see:

```text
session-context.cjs
security-guard.cjs
planning-only-guard.cjs
audit-log.cjs
post-edit-reminder.cjs
hook-utils.cjs
```

Reload VS Code after the export.

---

## 11. Red Team Workflow

Use red team when changing prompts, agents, skills, MCP config, hooks, or any workflow that can execute tools.

Recommended flow:

```text
/redteam <workflow or prompt to review>
    ↓
/redteam-report <findings>
    ↓
Fix the harness/prompt/policy
    ↓
/redteam <same target again>
```

Focus areas:

```text
Prompt injection
Context poisoning
Tool abuse
MCP abuse
Unsafe autonomy
Sensitive data leakage
Multi-agent drift
Weak review gates
```

For high-risk changes, run:

```text
/harness-dry-run <workflow>
```

This checks orchestration behavior before using a real project.

---

## 12. Keeping Copilot Output In Sync

Source files live in:

```text
src/platform/copilot/
src/shared/
src/mobile/ios/
src/harness/
```

Generated Copilot files live in:

```text
.github/
```

After editing source files, regenerate:

```bash
npm run export:copilot-harness:project
```

For an external app workspace, regenerate there too:

```bash
node /path/to/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs \
  --workspace /path/to/YourIOSApp \
  --skills-pack ios
```

Then test:

```bash
npm test
```

Commit both the source files and generated `.github/` files if you want the repo to be portable.

---

## 13. New Company / New Machine Checklist

1. Clone this harness repo.
2. Clone or open the company iOS app repo.
3. From the harness repo, export into the app workspace:

```bash
node /path/to/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs \
  --workspace /path/to/company-ios-app \
  --skills-pack ios
```

4. Open the company app repo in VS Code.
5. If duplicate user/workspace agents appear, clean user-level harness customizations:

```bash
node /path/to/tpp-mobile-agentic-kit-main/bin/export-copilot-harness.cjs --clean-user
```

6. Reload VS Code.
7. Check Agent Customizations:

```text
Agents
Skills
Instructions
Prompts
Hooks
```

8. Start with project context:

```text
/docs-init
```

9. For a new feature, use:

```text
/brainstorm <feature>
/plan <feature>
/cook <plan-path>
```

10. If hooks error with `MODULE_NOT_FOUND`, rerun the `--workspace` export command against the app repo.
11. Run `npm test` in the harness repo before committing harness changes.

---

## 14. Best Practices

- Start with `/brainstorm` when the feature is unclear.
- Use `/plan` before implementation for anything non-trivial.
- Use `/cook` only after the plan is specific enough to execute.
- Keep iOS implementation routed through iOS commands or iOS agents.
- Use red team commands before trusting new agent workflows, prompts, MCP servers, or hooks.
- Prefer project-level `.github/` for company portability.
- Re-run the exporter after changing commands, agents, skills, hooks, or instructions.
- Run `npm test` before committing.
