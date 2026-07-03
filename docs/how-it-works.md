# tpp-mobile-agentic-kit — How It Works

> Tài liệu giải thích kiến trúc, các khái niệm cốt lõi và cách các thành phần trong kit phối hợp với nhau.

---

## 1. Tổng quan

`tpp-mobile-agentic-kit` **không phải** là một app iOS/Android. Đây là **bộ "bộ não" hướng dẫn AI** (Claude Code, Codex CLI, Google Antigravity) cách phát triển app iOS/Android một cách có kỷ luật, đúng pattern và nhất quán.

```
Bạn (developer) ──► AI Coding Assistant ──► tpp-mobile-agentic-kit
                                               ├── Skills (kiến thức)
                                               ├── Agents (chuyên gia)
                                               ├── Commands (workflow)
                                               └── Hooks (bảo vệ nền)
```

---

## 2. Cấu trúc thư mục

```
tpp-mobile-agentic-kit/
├── bin/
│   ├── install.cjs          # Installer: copy/symlink files vào AI tool
│   └── uninstall.cjs
├── src/
│   ├── shared/              # Dùng chung iOS + Android
│   │   ├── commands/        # 30 slash commands (/plan, /cook, /fix...)
│   │   ├── skills/          # Shared skills (brainstorm, skill-creator)
│   │   ├── agents/          # Shared AI agents
│   │   └── rules/           # Workflow rules
│   ├── platform/            # Config theo AI platform
│   │   ├── claude/          # CLAUDE.md, hooks, settings
│   │   ├── codex/           # AGENTS.md, profiles
│   │   └── antigravity/     # GEMINI.md, workflows
│   └── mobile/              # Content theo mobile platform
│       ├── ios/             # 17 skills, 7 agents, 15 commands
│       └── android/         # 10 skills, 6 agents, 15 commands
└── tests/
```

---

## 3. Cách Installer hoạt động

Khi chạy `node bin/install.cjs`:

1. **Detect AI platform** đang dùng (claude / codex / antigravity)
2. **Copy/symlink** files phù hợp vào thư mục của AI tool:
   - Claude Code → `~/.claude/skills/`, `~/.claude/commands/`
   - Antigravity → `~/.gemini/antigravity/skills/`, `.agent/workflows/`
3. **Ghi manifest** ra `~/.tpp-mobile-agentic-kit.json` để track trạng thái

---

## 4. Ba khái niệm cốt lõi

### 4.1 🔧 Hook — Bảo vệ & inject tự động

Hook là **Node.js script** chạy ở tầng hạ tầng — **trước/sau khi AI dùng tool**. AI không biết hook tồn tại, hook âm thầm can thiệp.

**4 loại event trigger:**

| Event | Thời điểm | Ví dụ |
|-------|-----------|-------|
| `SessionStart` | Khi mở session mới | Detect Xcode project, inject env |
| `SubagentStart` | Khi spawn sub-agent | Inject build config, naming rules |
| `PreToolUse` | **Trước** khi AI dùng tool | Có thể **BLOCK** hoàn toàn |
| `PostToolUse` | **Sau** khi AI dùng tool | Inject reminder, gợi ý linter |

**Ví dụ thực tế:**

```
privacy-block.cjs (PreToolUse)
  AI muốn đọc .env → Hook BLOCK → exit code 2
  AI phải hỏi user → User gõ "APPROVED:" → Cho qua

swift-lint-reminder.cjs (PostToolUse)
  AI edit file .swift → Hook inject vào context:
  "Hãy chạy: swiftlint lint --path File.swift"

session-init.cjs (SessionStart)
  Session mới → Hook scan → tìm MyApp.xcworkspace
  → Inject: "Xcode project: MyApp, path: /..."
```

**Input/Output là JSON (stdin/stdout):**

```json
// Input
{ "type": "PreToolUse", "tool_name": "Read", "tool_input": { "file_path": ".env" } }

// Output: Block
{ "hookSpecificOutput": { "decision": "block", "reason": "Sensitive file" } }

// Output: Inject context
{ "hookSpecificOutput": { "additionalContext": "## SwiftLint Reminder\n..." } }
```

**Danh sách hooks trong repo:**

| Hook | Trigger | Chức năng |
|------|---------|-----------|
| `session-init` | SessionStart | Detect Xcode, inject env context |
| `subagent-init` | SubagentStart | Inject plan context + naming rules |
| `scout-block` | PreToolUse | Block đọc DerivedData, Pods, node_modules |
| `privacy-block` | PreToolUse | Block đọc .env, .p12, .pem, SSH keys |
| `signing-guard` | PreToolUse | Block các lệnh xóa signing certs nguy hiểm |
| `swift-lint-reminder` | PostToolUse | Nhắc chạy SwiftLint sau khi edit .swift |
| `post-edit-simplify-reminder` | PostToolUse | Nhắc refactor nếu file > 150 lines |
| `dev-rules-reminder` | UserPromptSubmit | Nhắc YAGNI/KISS/DRY |

**Cấu hình hook** qua `.claude/.ck.json`:
```json
{
  "hooks": {
    "session-init": true,
    "privacy-block": true,
    "swift-lint-reminder": false
  }
}
```

---

### 4.2 📚 Skill — Domain knowledge cho AI

Skill là **Markdown file** chứa kiến thức chuyên sâu. Khi AI làm task liên quan, skill được load vào context window — giống AI "đọc sách" trước khi làm việc.

**Cấu trúc:**
```
ios-architecture/
├── SKILL.md              ← Entry point, lean (< 150 lines)
└── references/           ← Chi tiết kỹ thuật (progressive disclosure)
    ├── mvvm-pattern.md
    ├── coordinator-pattern.md
    └── clean-architecture.md
```

**SKILL.md luôn có YAML frontmatter:**
```yaml
---
name: ios-architecture
description: iOS architectural patterns - MVVM, Coordinator, Clean Architecture
version: 1.0.0
languages: [swift]
platforms: [ios]
tags: [architecture, mvvm, coordinator, clean-architecture]
---
```

**Cách skill kích hoạt:**
- **Passive (tự động)**: AI nhận ra context liên quan → tự load skill phù hợp
- **Active (tường minh)**: User gọi: `"Use the ios-architecture skill"`

**iOS Skills (17):**

| Skill | Nội dung |
|-------|----------|
| `xcode-build` | Build config, schemes, xcodebuild |
| `ios-architecture` | MVVM, Coordinator, Clean Architecture |
| `ios-testing` | XCTest, XCUITest, TDD, snapshot testing |
| `ios-debugging` | LLDB, Instruments, crash analysis |
| `swift-patterns` | Protocols, generics, async/await |
| `swiftui-components` | SwiftUI views, modifiers, animations |
| `uikit-patterns` | UIKit, Auto Layout, table/collection views |
| `networking-layer` | URLSession, Alamofire, async/await |
| `core-data-realm` | CoreData, Realm, data persistence |
| `ios-security` | Keychain, encryption, biometrics |
| `fastlane-automation` | CI/CD, match, gym, deliver |
| `spm-management` | Swift Package Manager |
| `cocoapods-management` | CocoaPods integration |
| `accessibility` | VoiceOver, Dynamic Type |
| `app-store-submission` | App Store Connect, metadata |
| `ui-ux-pro-max` | UI/UX design, 50+ styles |
| `brainstorm` | Solution ideation, trade-off analysis |

> **Skill = sách giáo khoa chuyên ngành.** AI đọc → biết cách làm đúng. Không chứa logic, chỉ là kiến thức tĩnh.

---

### 4.3 🤖 Agent — Chuyên gia được assign việc

Agent là **Markdown file định nghĩa persona + role + workflow**. Khi được gọi, AI "hóa thân" thành agent đó để thực hiện task cụ thể với isolated context.

**Ví dụ `developer.md`:**
```yaml
---
name: developer
model: haiku   ← Dùng model nhỏ hơn để tiết kiệm token
---
```

Agent `developer` tự:
- Detect platform (iOS hay Android) từ file trong project
- Đọc plan → implement → validate → report
- Gọi skills liên quan (`swift-patterns`, `ios-architecture`)

**Orchestrator pattern:**
```
Orchestrator (AI chính)
    ├── spawn → brainstormer agent  (debate solutions)
    ├── spawn → developer agent     (viết code)
    ├── spawn → tester agent        (chạy tests)
    └── spawn → code-reviewer agent (review code)
```

**iOS Agents (7):**

| Agent | Vai trò |
|-------|---------|
| `planner` | Lập kế hoạch, phân tích architecture |
| `developer` | Viết code Swift/Kotlin production-grade |
| `swiftui-builder` | Chuyên xây dựng SwiftUI UI |
| `tester` | QA, XCTest/JUnit |
| `xcode-doctor` | Debug Xcode issues |
| `fastlane-deployer` | CI/CD, deployment |
| `app-store-publisher` | App Store submission |

---

## 5. So sánh Hook vs Skill vs Agent

```
                    ┌─────────────────────────────────────────┐
                    │            AI COGNITIVE LAYER           │
                    │                                         │
                    │  SKILL (kiến thức)                      │
                    │  "Tôi biết MVVM là gì, cách implement"  │
                    │                                         │
                    │  AGENT (persona)                        │
                    │  "Tôi là Developer, dùng skill iOS Arch"│
                    └─────────────────────────────────────────┘
                                       ▲
                         context inject│
                    ┌──────────────────┴──────────────────────┐
                    │           INFRASTRUCTURE LAYER           │
                    │                                         │
                    │  HOOK (tự động, nền, AI không biết)     │
                    │  PreToolUse:  AI đọc .env → BLOCK       │
                    │  PostToolUse: AI edit .swift → REMIND   │
                    │  SessionStart: Detect Xcode → INJECT    │
                    └─────────────────────────────────────────┘
```

| | Hook | Skill | Agent |
|--|------|-------|-------|
| **Ngôn ngữ** | Node.js (code) | Markdown (text) | Markdown (text) |
| **Trigger** | Event lifecycle | Context relevance | Explicit assignment |
| **Có thể BLOCK** | ✅ Có (exit code 2) | ❌ Không | ❌ Không |
| **Chạy ở đâu** | Host machine | Context window | Sub-process |
| **AI biết không** | ❌ Không | ✅ Có | ✅ Có |
| **Mục đích** | Guard + inject | Teach + inform | Specialize + act |

---

## 6. Commands & Development Flow

### Slash Commands

Commands là **Markdown workflow files** hướng dẫn AI thực hiện chuỗi bước có thứ tự.

**Typical development flow:**

```
/brainstorm <idea>          # Debate 2-3 approaches → chọn best
    ↓
/plan <task>                # Tạo ./plans/YYMMDD-slug/plan.md
    ↓
/cook <plan-path>           # code → test → fix → review (loop)
    ↓
/git-cm && /git-pr          # Commit + Pull Request
```

### `/cook` orchestrates toàn bộ:

```
/cook = /code → /test → /fix (loop nếu fail) → /review
```

### Command variants:

| Base | Variants | Dùng khi |
|------|----------|----------|
| `/fix` | `/fix-fast`, `/fix-hard`, `/fix-ui`, `/fix-ci` | Mức độ phức tạp khác nhau |
| `/plan` | `/plan-fast`, `/plan-hard`, `/plan-validate` | Mức độ chi tiết khác nhau |
| `/cook` | `/cook-auto`, `/cook-auto-fast`, `/cook-auto-parallel` | Mức độ automation |

---

## 7. Chi tiết: `/brainstorm` cho iOS

Khi gõ `/brainstorm "Add offline mode to iOS app"`:

```
Step 1: Resolve naming
        → plans/reports/brainstorm-260325-1008-offline.md

Step 2: Scout codebase (sub-agent haiku)
        → Đọc ./docs/, tìm code liên quan
        → Auto-load iOS skills: ios-architecture, core-data-realm, networking-layer

Step 3: Clarify scope (nếu vague)
        → AskUserQuestion: "Cần offline cho tính năng nào?"

Step 4: Research (parallel sub-agents)
        Agent 1: CoreData vs Realm vs SQLite
        Agent 2: Sync strategies
        Agent 3: Network reachability patterns

Step 5: Debate options
        Option A: CoreData + CloudKit
        Option B: Realm + custom sync
        → Pros / Cons / Effort / Complexity table

Step 6: Consensus
        → AskUserQuestion: "Bạn chọn approach nào?"
        → Document: phases, risks, success criteria

Step 7: Save report
        → plans/reports/brainstorm-260325-1008-offline.md

Step 8: Transition
        → "Ready to /plan?" → pass report làm context
```

**3 artifact của brainstorm:**

| File | Vai trò |
|------|---------|
| `brainstorm.md` (command) | Script 8 bước — "làm gì" |
| `brainstormer.md` (agent) | Persona, expertise — "là ai" |
| `brainstorm/SKILL.md` (skill) | Kiến thức nền — "biết gì" |

---

## 8. Multi-Platform AI Support

| Platform | Config File | Cơ chế đặc biệt |
|----------|-------------|-----------------|
| Claude Code | `CLAUDE.md` | Hooks, slash commands, settings |
| Codex CLI | `AGENTS.md` | Skills via profiles |
| Google Antigravity | `GEMINI.md` | `// turbo` auto-execute, SubAgent delegation |

**Antigravity Terminal Policies:**
- **Off**: Require approval for all commands
- **Auto**: Auto-approve safe commands
- **Turbo**: Auto-execute tất cả steps có `// turbo` prefix

---

## 9. Extending — Tạo Custom Skill

```
# 1. Dùng built-in creator
"Create a skill for [your domain]"

# 2. Claude tạo structure:
~/.claude/skills/your-skill/
├── SKILL.md              # Required (< 150 lines)
├── references/           # Optional: domain knowledge
│   └── patterns.md
└── scripts/              # Optional: automation scripts
    └── helper.py
```

**Best practices:**

| Rule | Lý do |
|------|-------|
| SKILL.md < 150 lines | Giữ context lean |
| Description < 200 chars | Enables auto-activation |
| Split into references/ | Progressive disclosure |
| Scripts < 150 lines | Modular, maintainable |

---

*Last updated: 2026-04-01*
