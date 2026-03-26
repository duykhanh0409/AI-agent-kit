import fs from "fs";
import path from "path";
import { parseMarkdownSync } from "./parse-markdown-content";

export interface CommandData {
  name: string;
  description: string;
  platform: "ios" | "android" | "shared";
  content: string;
}

const ROOT = path.join(process.cwd(), "..");

const CMD_DIRS = [
  { dir: path.join(ROOT, "src/shared/commands"), platform: "shared" as const },
  { dir: path.join(ROOT, "src/mobile/ios/commands"), platform: "ios" as const },
  { dir: path.join(ROOT, "src/mobile/android/commands"), platform: "android" as const },
];

export function loadAllCommands(): CommandData[] {
  const commands: CommandData[] = [];

  for (const { dir, platform } of CMD_DIRS) {
    if (!fs.existsSync(dir)) continue;

    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { frontmatter, content } = parseMarkdownSync(raw);

      commands.push({
        name: file.replace(/\.md$/, ""),
        description: (frontmatter.description as string) || "",
        platform,
        content,
      });
    }
  }

  return commands.sort((a, b) => a.name.localeCompare(b.name));
}
