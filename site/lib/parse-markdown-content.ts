import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

export interface ParsedMarkdown {
  frontmatter: Record<string, unknown>;
  content: string;
  htmlContent: string;
}

export async function parseMarkdown(raw: string): Promise<ParsedMarkdown> {
  let data: Record<string, unknown> = {};
  let content = raw;
  try {
    const parsed = matter(raw);
    data = parsed.data;
    content = parsed.content;
  } catch {
    // Invalid YAML frontmatter — use raw content
  }
  const processed = await remark().use(html).process(content);
  return {
    frontmatter: data,
    content,
    htmlContent: processed.toString(),
  };
}

export function parseMarkdownSync(raw: string) {
  try {
    const { data, content } = matter(raw);
    return { frontmatter: data, content };
  } catch {
    // File has invalid YAML frontmatter — return raw content without metadata
    return { frontmatter: {} as Record<string, unknown>, content: raw };
  }
}
