// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, SectionCard } from "@/components/dashboard/kit";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/student-import")({
  head: () => ({ meta: [{ title: "Import Students — D4EXAM" }] }),
  component: () => (
    <div className="space-y-6">
      <PageHeader title="Import Students" description="Student import moved to departmental officers." />
      <SectionCard title="Use Departmental Officer workspace">
        <p className="text-sm text-muted-foreground">
          Student import is available under the officer platform so department staff can onboard
          students for their programmes. No existing student data was removed.
        </p>
        <Button asChild className="mt-4 rounded-full">
          <Link to="/officer/student-import">Go to officer import</Link>
        </Button>
      </SectionCard>
    </div>
  ),
});
