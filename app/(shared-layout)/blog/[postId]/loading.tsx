import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      {/* Back button */}
      <Skeleton className="h-10 w-24 mb-4" />

      {/* Image */}
      <Skeleton className="h-[400px] w-full rounded-xl mb-8" />

      {/* Title */}
      <Skeleton className="h-10 w-3/4 mb-4" />

      {/* Posted on */}
      <Skeleton className="h-6 w-1/4 mb-4" />

      {/* Body */}
      <Skeleton className="h-10 w-full mb-8" />

      {/* Separator */}
      <Skeleton className="h-8 w-full mb-8" />

      {/* Comments */}
      <Skeleton className="h-10 w-full mb-8" />

      {/* Comment section */}
      <Skeleton className="h-10 w-full mb-8" />
    </div>
  );
}
