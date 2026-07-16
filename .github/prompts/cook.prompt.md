---
name: "cook"
description: "Execute an approved iOS plan through code, tests, fixes, and review."
argument-hint: "[plan path]"
agent: "agent"
model: "Claude Sonnet"
tools: ["search/codebase", "search/usages", "edit", "runCommands", "vscode/askQuestion"]
---

# Cook an Approved iOS Plan

## Your Mission

```text
Implement feature end-to-end: ${input:planPath:Path to plans/.../plan.md or plan directory}
```

This prompt replaces the old `/cook` command. It executes an already approved plan through implementation, test, fix, and review.

## Guardrail: Plan Required

Before editing any code:

- Read the supplied plan path.
- If the argument is a directory, read `plan.md` and all `phase-*.md` files inside it.
- If the argument is a `plan.md`, read sibling `phase-*.md` files.
- If no plan exists, stop and ask the user whether to run `/plan`.
- If the plan is vague, missing ownership boundaries, or not approved, ask for clarification before editing.

Do not skip this gate.

## Copilot Runtime Mapping

Old workflow:

```text
planner -> developer -> tester -> code-reviewer -> report
```

Copilot mapping:

- planning validation -> current agent or `ios-planner`
- implementation -> `ios-developer` behavior
- tests -> `ios-tester` behavior
- build/signing failures -> `ios-build-doctor` behavior
- final review -> `ios-reviewer` behavior or `/review`
- old model split -> use `Claude Sonnet` for balanced implementation orchestration, then rely on custom agents for phase-specific routing.

## Workflow

### Step 1: Read and Validate Plan

Read:

- `plan.md`
- every `phase-*.md`
- brainstorm report if referenced
- relevant docs if referenced

Extract:

- phase order
- dependencies
- file ownership boundaries
- validation commands
- open questions
- success criteria

If phases overlap on the same files, run them sequentially. If phases are independent, you may still keep execution sequential unless the user explicitly asks for parallel work.

### Step 2: Confirm Execution Scope

Before the first edit, summarize:

- plan path
- phases to execute
- files expected to change
- commands expected to run
- any open questions or risks

Ask for confirmation if:

- the plan does not say approved
- files outside ownership are needed
- build/signing/dependency changes are likely
- external services, credentials, or production configs are involved

### Step 3: Implement Phase by Phase

For each phase:

1. Re-read the phase file.
2. Implement only the phase's owned files.
3. Follow `.github/instructions/ios.instructions.md`.
4. Prefer small changes and app-local patterns.
5. Keep Swift code safe:
   - no new force unwraps
   - no avoidable force casts
   - no UI updates off the main actor/thread
   - no secret/PII logging
6. Update phase todo/status only if the project expects plan files to be maintained.

### Step 4: Verify During Implementation

After each meaningful chunk:

- run the narrowest useful compile/build check
- run targeted tests when available
- run SwiftLint if configured and touched files are lint-sensitive
- fix failures before moving to the next phase

Prefer commands discovered from the repo. If no command is documented, infer carefully from the Xcode project/workspace and scheme.

Common examples:

```bash
xcodebuild build -scheme {Scheme} -destination 'platform=iOS Simulator,name=iPhone 16'
xcodebuild test -scheme {Scheme} -destination 'platform=iOS Simulator,name=iPhone 16'
swiftlint lint
```

### Step 5: Fix Loop

If build/test/lint fails:

1. classify the failure:
   - compile error
   - test failure
   - lint violation
   - signing/project config
   - dependency issue
   - simulator/environment issue
2. identify root cause
3. make the smallest fix
4. rerun the failing command
5. repeat until green or clearly blocked

Do not weaken tests, skip tests, or silence warnings just to pass.

### Step 6: Final Review

Before completion, review changes against:

- correctness
- edge cases
- Swift safety
- memory management and retain cycles
- concurrency/main actor behavior
- architecture consistency
- security/privacy
- accessibility/Dynamic Type for UI changes
- test coverage
- build/lint risk

If issues remain, fix them or list them clearly.

### Step 7: Report

Final response must include:

- plan path
- phases completed
- files changed
- build/test/lint commands run and results
- failures fixed
- remaining risks or follow-ups

## Stop Conditions

Stop and ask the user if:

- there is no plan
- the plan conflicts with current code
- required files are missing
- the implementation needs credentials, provisioning profiles, or production config
- a requested change would violate security/privacy rules
