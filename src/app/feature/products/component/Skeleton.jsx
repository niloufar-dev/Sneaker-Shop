import { Skeleton } from "@/components/ui/skeleton";

export default function ProductSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 md:px-12">
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="group space-y-3">

          
          <div className="relative overflow-hidden rounded-xl bg-[#f2f1ed]">
            <Skeleton className="aspect-[4/5] w-full rounded-xl bg-gradient-to-r from-[#e9e7e1] via-[#f8f7f3] to-[#e9e7e1] animate-pulse" />
          </div>

          
          <div className="space-y-2 px-1">
            <Skeleton className="h-3 w-1/3 rounded-full" />
            <Skeleton className="h-4 w-4/5 rounded-full" />

            
            <div className="flex gap-2 pt-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton
                  key={i}
                  className="h-3 w-3 rounded-full"
                />
              ))}
            </div>

            
            <Skeleton className="h-4 w-1/2 rounded-full mt-3" />
          </div>
        </div>
      ))}
    </div>
  );
}