import { loadAllSkills } from "@/lib/load-skills-data";
import { SkillsPageClient } from "@/components/skills-page-client";

export const dynamic = "force-dynamic";

export default function SkillsPage() {
  const skills = loadAllSkills();
  return <SkillsPageClient skills={skills} />;
}
