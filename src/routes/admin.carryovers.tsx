import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, SectionCard } from "@/components/dashboard/kit";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/carryovers")({
  head: () => ({ meta: [{ title: "Carryover Students — D4EXAM" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader title="Carryover Students" description="Managed by departmental officers." />
      <SectionCard title="Moved to Departmental Officer">
        <p className="text-sm text-muted-foreground">
          Carryover registration is handled by departmental officers. Existing carryover records remain intact.
        </p>
        <Button asChild className="mt-4 rounded-full">
          <Link to="/officer/carryovers">Open officer carryovers</Link>
        </Button>
      </SectionCard>
    </div>
  ),
});
