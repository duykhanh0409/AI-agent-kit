import fs from "fs";
import path from "path";
import { parseMarkdownSync } from "./parse-markdown-content";

export interface SkillData {
  name: string;
  description: string;
  version: string;
  platform: "ios" | "android" | "shared";
  tags: string[];
  content: string;
}

const ROOT = path.join(process.cwd(), "..");

const SKILL_DIRS = [
  { dir: path.join(ROOT, "src/mobile/ios/skills"), platform: "ios" as const },
  { dir: path.join(ROOT, "src/mobile/android/skills"), platform: "android" as const },
  { dir: path.join(ROOT, "src/shared/skills"), platform: "shared" as const },
];

export function loadAllSkills(): SkillData[] {
  const skills: SkillData[] = [];

  for (const { dir, platform } of SKILL_DIRS) {
    if (!fs.existsSync(dir)) continue;

    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;

      const skillFile = path.join(dir, entry.name, "SKILL.md");
      if (!fs.existsSync(skillFile)) continue;

      const raw = fs.readFileSync(skillFile, "utf-8");
      const { frontmatter, content } = parseMarkdownSync(raw);

      skills.push({
        name: (frontmatter.name as string) || entry.name,
        description: (frontmatter.description as string) || "",
        version: (frontmatter.version as string) || "1.0.0",
        platform,
        tags: (frontmatter.tags as string[]) || [],
        content,
      });
    }
  }

  return skills.sort((a, b) => a.name.localeCompare(b.name));
}
