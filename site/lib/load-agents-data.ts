import fs from "fs";
import path from "path";
import { parseMarkdownSync } from "./parse-markdown-content";

export interface AgentData {
  name: string;
  description: string;
  model: string;
  platform: "ios" | "android" | "shared";
  content: string;
}

const ROOT = path.join(process.cwd(), "..");

const AGENT_DIRS = [
  { dir: path.join(ROOT, "src/mobile/ios/agents"), platform: "ios" as const },
  { dir: path.join(ROOT, "src/mobile/android/agents"), platform: "android" as const },
  { dir: path.join(ROOT, "src/shared/agents"), platform: "shared" as const },
];

export function loadAllAgents(): AgentData[] {
  const agents: AgentData[] = [];

  for (const { dir, platform } of AGENT_DIRS) {
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { frontmatter, content } = parseMarkdownSync(raw);

      agents.push({
        name: (frontmatter.name as string) || file.replace(/\.md$/, ""),
        description: (frontmatter.description as string) || "",
        model: (frontmatter.model as string) || "",
        platform,
        content,
      });
    }
  }

  return agents.sort((a, b) => a.name.localeCompare(b.name));
}
