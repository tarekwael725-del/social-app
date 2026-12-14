import Card from "../ui/Card";
import Skeleton from "../ui/Skeleton";

export default function ProfileSkeleton() {
  return (
    <div className="space-y-4">
      <Card className="overflow-hidden">
        <Skeleton className="h-32 rounded-none sm:h-44" />
        <div className="px-5 pb-5 sm:px-6">
          <Skeleton className="-mt-12 size-24 rounded-full ring-4 ring-surface sm:-mt-16 sm:size-32" />
          <Skeleton className="mt-4 h-6 w-44" />
          <Skeleton className="mt-2 h-4 w-24" />
          <Skeleton className="mt-5 h-16 w-full rounded-xl" />
        </div>
      </Card>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <Skeleton key={i} className="aspect-square rounded-xl" />
        ))}
      </div>
    </div>
  );
}
