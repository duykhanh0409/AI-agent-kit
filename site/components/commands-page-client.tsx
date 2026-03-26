"use client";

import { useState } from "react";
import type { CommandData } from "@/lib/load-commands-data";
import { TabNavigation } from "./tab-navigation";
import { SearchInput } from "./search-input";

export function CommandsPageClient({ commands }: { commands: CommandData[] }) {
  const [search, setSearch] = useState("");

  const shared = commands.filter((c) => c.platform === "shared");
  const ios = commands.filter((c) => c.platform === "ios");
  const android = commands.filter((c) => c.platform === "android");

  const tabs = [
    { id: "shared", label: "Shared", count: shared.length },
    { id: "ios", label: "iOS", count: ios.length },
    { id: "android", label: "Android", count: android.length },
  ];

  const filterCommands = (items: CommandData[]) => {
    if (!search) return items;
    const q = search.toLowerCase();
    return items.filter(
      (c) => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
    );
  };

  const getCommandsForTab = (tab: string) => {
    if (tab === "shared") return filterCommands(shared);
    if (tab === "ios") return filterCommands(ios);
    return filterCommands(android);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Commands</h1>
      <p className="mt-2 text-[var(--color-text-secondary)]">
        All available slash commands with descriptions
      </p>

      <div className="mt-6 max-w-md">
        <SearchInput value={search} onChange={setSearch} placeholder="Search commands..." />
      </div>

      <div className="mt-8">
        <TabNavigation tabs={tabs}>
          {(activeTab) => {
            const items = getCommandsForTab(activeTab);
            if (items.length === 0) {
              return <p className="text-[var(--color-text-muted)] py-8 text-center">No commands found.</p>;
            }
            return (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] text-left">
                      <th className="pb-3 pr-4 font-semibold">Command</th>
                      <th className="pb-3 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((cmd) => (
                      <tr key={`${cmd.platform}-${cmd.name}`} className="border-b border-[var(--color-border)]">
                        <td className="py-3 pr-4">
                          <code className="rounded-md bg-[var(--color-code-bg)] px-2 py-1 text-[var(--color-accent)] font-medium">
                            /{cmd.name}
                          </code>
                        </td>
                        <td className="py-3 text-[var(--color-text-secondary)]">{cmd.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }}
        </TabNavigation>
      </div>
    </div>
  );
}
