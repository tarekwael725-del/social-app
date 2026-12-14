import Card from "../ui/Card";
import Skeleton from "../ui/Skeleton";

export default function PostSkeleton({ withImage = true }) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        <Skeleton className="size-11 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-2/3" />
      </div>
      {withImage && <Skeleton className="mt-4 aspect-[4/3] w-full rounded-xl" />}
      <div className="mt-4 flex gap-3">
        <Skeleton className="h-8 w-16 rounded-full" />
        <Skeleton className="h-8 w-16 rounded-full" />
      </div>
    </Card>
  );
}
