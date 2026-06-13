import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsLoading() {
  return (
    <div className="container py-8 md:py-12">
      <Skeleton className="h-3 w-48" />
      <Skeleton className="mt-6 h-12 w-72" />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[256px_1fr]">
        <aside className="hidden space-y-6 lg:block">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3 border-b border-border pb-5">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-3 w-32" />
              <Skeleton className="h-3 w-28" />
            </div>
          ))}
        </aside>

        <div>
          <div className="flex items-center justify-between border-b border-border pb-4">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-9 w-44" />
          </div>
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
