import { loadAllAgents } from "@/lib/load-agents-data";
import { AgentsPageClient } from "@/components/agents-page-client";

export const dynamic = "force-dynamic";

export default function AgentsPage() {
  const agents = loadAllAgents();
  return <AgentsPageClient agents={agents} />;
}
