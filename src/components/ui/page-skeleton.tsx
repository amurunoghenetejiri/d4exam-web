import { cn } from "@/lib/utils";

/** Full-page dashboard skeleton — use instead of spinners while data loads. */
export function PageSkeleton({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("mx-auto w-full max-w-5xl space-y-4 animate-in fade-in duration-300", className)}
    >
      <div className="space-y-2">
        <div className="h-8 w-56 max-w-[70%] animate-pulse rounded-lg bg-slate-200/90" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-slate-200/60" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl border border-slate-100 bg-slate-100/90" />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="h-40 animate-pulse rounded-2xl bg-slate-100" />
        <div className="h-40 animate-pulse rounded-2xl bg-slate-100" />
      </div>
      <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="h-10 w-10 shrink-0 animate-pulse rounded-full bg-slate-200/80" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-3 w-2/3 animate-pulse rounded bg-slate-200/80" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="aspect-[4/3] animate-pulse rounded-xl bg-slate-200/70" />
      ))}
    </div>
  );
}
