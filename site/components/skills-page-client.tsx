"use client";

import { useState } from "react";
import type { SkillData } from "@/lib/load-skills-data";
import { TabNavigation } from "./tab-navigation";
import { SearchInput } from "./search-input";

export function SkillsPageClient({ skills }: { skills: SkillData[] }) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const iosSkills = skills.filter((s) => s.platform === "ios");
  const androidSkills = skills.filter((s) => s.platform === "android");
  const sharedSkills = skills.filter((s) => s.platform === "shared");

  const tabs = [
    { id: "ios", label: "iOS", count: iosSkills.length },
    { id: "android", label: "Android", count: androidSkills.length },
    { id: "shared", label: "Shared", count: sharedSkills.length },
  ];

  const filterSkills = (items: SkillData[]) => {
    if (!search) return items;
    const q = search.toLowerCase();
    return items.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.tags.some((t) => t.toLowerCase().includes(q))
    );
  };

  const getSkillsForTab = (tab: string) => {
    if (tab === "ios") return filterSkills(iosSkills);
    if (tab === "android") return filterSkills(androidSkills);
    return filterSkills(sharedSkills);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Skills</h1>
      <p className="mt-2 text-[var(--color-text-secondary)]">
        Expert skills for iOS, Android, and shared development tasks
      </p>

      <div className="mt-6 max-w-md">
        <SearchInput value={search} onChange={setSearch} placeholder="Search skills..." />
      </div>

      <div className="mt-8">
        <TabNavigation tabs={tabs}>
          {(activeTab) => {
            const items = getSkillsForTab(activeTab);
            if (items.length === 0) {
              return <p className="text-[var(--color-text-muted)] py-8 text-center">No skills found.</p>;
            }
            return (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((skill) => (
                  <div
                    key={`${skill.platform}-${skill.name}`}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setExpanded(expanded === skill.name ? null : skill.name)}
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold">{skill.name}</h3>
                      <span className="shrink-0 rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-xs text-[var(--color-accent)]">
                        v{skill.version}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)] line-clamp-2">
                      {skill.description}
                    </p>
                    {skill.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {skill.tags.slice(0, 4).map((tag) => (
                          <span key={tag} className="rounded-md bg-[var(--color-code-bg)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {expanded === skill.name && (
                      <pre className="mt-4 max-h-60 overflow-auto rounded-lg bg-[var(--color-code-bg)] p-3 text-xs whitespace-pre-wrap">
                        {skill.content.trim()}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            );
          }}
        </TabNavigation>
      </div>
    </div>
  );
}
