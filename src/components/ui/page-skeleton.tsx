import { cn } from "@/lib/utils";

const pulse = "relative overflow-hidden bg-slate-200/80 before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/60 before:to-transparent";

/** Full-page dashboard skeleton with moving shimmer lines. */
export function PageSkeleton({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("mx-auto w-full max-w-5xl space-y-4 p-1", className)}
    >
      <style>{`@keyframes shimmer{100%{transform:translateX(100%)}}`}</style>
      <div className="space-y-2">
        <div className={cn("h-8 w-56 max-w-[70%] rounded-lg", pulse)} />
        <div className={cn("h-4 w-80 max-w-full rounded-md", pulse)} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={cn("h-24 rounded-2xl border border-slate-100", pulse)} />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={cn("h-40 rounded-2xl", pulse)} />
        <div className={cn("h-40 rounded-2xl", pulse)} />
      </div>
      <div className="space-y-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className={cn("h-10 w-10 shrink-0 rounded-full", pulse)} />
            <div className="min-w-0 flex-1 space-y-2">
              <div className={cn("h-3 w-2/3 rounded", pulse)} />
              <div className={cn("h-3 w-1/2 rounded", pulse)} />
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
      <style>{`@keyframes shimmer{100%{transform:translateX(100%)}}`}</style>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={cn("aspect-[4/3] rounded-xl", pulse)} />
      ))}
    </div>
  );
}
