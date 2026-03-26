import { loadAllCommands } from "@/lib/load-commands-data";
import { CommandsPageClient } from "@/components/commands-page-client";

export const dynamic = "force-dynamic";

export default function CommandsPage() {
  const commands = loadAllCommands();
  return <CommandsPageClient commands={commands} />;
}
