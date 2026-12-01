// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, SectionCard } from "@/components/dashboard/kit";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";

export const Route = createFileRoute("/admin/students")({
  head: () => ({ meta: [{ title: "Students — D4EXAM" }] }),
  component: Page,
});

function Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Students"
        description="Student registration is handled by departmental officers."
      />
      <SectionCard title="Moved to Departmental Officer">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Adding students, importing students, and managing student profiles is now on the
          <strong> Departmental Officer </strong> platform. Existing student records were not deleted —
          officers manage them from their workspace.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button asChild className="rounded-full">
            <Link to="/officer/students">
              <GraduationCap className="mr-2 h-4 w-4" />
              Open officer students (if you also have officer access)
            </Link>
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          School admins still manage structure (faculties, departments, levels), teachers, and officers.
        </p>
      </SectionCard>
    </div>
  );
}
