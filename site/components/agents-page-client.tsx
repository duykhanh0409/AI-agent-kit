"use client";

import { useState } from "react";
import type { AgentData } from "@/lib/load-agents-data";
import { TabNavigation } from "./tab-navigation";
import { SearchInput } from "./search-input";

export function AgentsPageClient({ agents }: { agents: AgentData[] }) {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>(null);

  const ios = agents.filter((a) => a.platform === "ios");
  const android = agents.filter((a) => a.platform === "android");
  const shared = agents.filter((a) => a.platform === "shared");

  const tabs = [
    { id: "ios", label: "iOS", count: ios.length },
    { id: "android", label: "Android", count: android.length },
    { id: "shared", label: "Shared", count: shared.length },
  ];

  const filterAgents = (items: AgentData[]) => {
    if (!search) return items;
    const q = search.toLowerCase();
    return items.filter(
      (a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
    );
  };

  const getAgentsForTab = (tab: string) => {
    if (tab === "ios") return filterAgents(ios);
    if (tab === "android") return filterAgents(android);
    return filterAgents(shared);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Agents</h1>
      <p className="mt-2 text-[var(--color-text-secondary)]">
        Specialized AI agents for planning, coding, testing, and deployment
      </p>

      <div className="mt-6 max-w-md">
        <SearchInput value={search} onChange={setSearch} placeholder="Search agents..." />
      </div>

      <div className="mt-8">
        <TabNavigation tabs={tabs}>
          {(activeTab) => {
            const items = getAgentsForTab(activeTab);
            if (items.length === 0) {
              return <p className="text-[var(--color-text-muted)] py-8 text-center">No agents found.</p>;
            }
            return (
              <div className="grid gap-4 sm:grid-cols-2">
                {items.map((agent) => (
                  <div
                    key={`${agent.platform}-${agent.name}`}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setExpanded(expanded === agent.name ? null : agent.name)}
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold">{agent.name}</h3>
                      {agent.model && (
                        <span className="shrink-0 rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-xs text-[var(--color-accent)]">
                          {agent.model}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[var(--color-text-secondary)] line-clamp-3">
                      {agent.description}
                    </p>
                    {expanded === agent.name && (
                      <pre className="mt-4 max-h-60 overflow-auto rounded-lg bg-[var(--color-code-bg)] p-3 text-xs whitespace-pre-wrap">
                        {agent.content.trim()}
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
