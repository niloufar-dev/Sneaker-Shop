import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailsSkeleton() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

        
        <div className="space-y-4">
          <Skeleton className="w-full aspect-[4/5] rounded-none bg-neutral-200" />

          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton
                key={index}
                className="aspect-square rounded-none bg-neutral-200"
              />
            ))}
          </div>
        </div>

        
        <div className="space-y-7">
          <div className="space-y-3">
            <Skeleton className="h-3 w-24 bg-neutral-200" />
            <Skeleton className="h-8 w-3/4 bg-neutral-200" />
            <Skeleton className="h-5 w-28 bg-neutral-200" />
          </div>

          <Skeleton className="h-4 w-32 bg-neutral-200" />

          <div className="space-y-3">
            <Skeleton className="h-4 w-24 bg-neutral-200" />
            <div className="flex gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-10 w-10 rounded-full bg-neutral-200"
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Skeleton className="h-4 w-20 bg-neutral-200" />
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="h-12 rounded-none bg-neutral-200"
                />
              ))}
            </div>
          </div>

          <Skeleton className="h-12 w-full rounded-none bg-neutral-300" />

          <div className="space-y-3 pt-4 border-t">
            <Skeleton className="h-4 w-full bg-neutral-200" />
            <Skeleton className="h-4 w-5/6 bg-neutral-200" />
            <Skeleton className="h-4 w-4/6 bg-neutral-200" />
          </div>
        </div>

      </div>
    </div>
  );
}