import { cn } from "../../lib/cn";

const SIZES = {
  xs: "size-7 text-[10px]",
  sm: "size-9 text-xs",
  md: "size-11 text-sm",
  lg: "size-24 text-3xl sm:size-32 sm:text-4xl",
};

export default function UserAvatar({ user, size = "sm", ring = false, className }) {
  const sizeClass = SIZES[size] ?? SIZES.sm;
  const initial = user?.name?.trim()?.[0]?.toUpperCase() ?? "?";

  const avatar = user?.photo ? (
    <img
      src={user.photo}
      alt={user?.name ? `${user.name}'s profile photo` : "Profile photo"}
      loading="lazy"
      className={cn(sizeClass, "rounded-full bg-default object-cover", ring && "ring-2 ring-surface")}
    />
  ) : (
    <span
      aria-hidden="true"
      className={cn(sizeClass, "grid place-items-center rounded-full bg-brand-gradient font-bold text-white", ring && "ring-2 ring-surface")}
    >
      {initial}
    </span>
  );

  if (!ring) return <span className={cn("inline-flex shrink-0", className)}>{avatar}</span>;

  return (
    <span className={cn("inline-flex shrink-0 rounded-full bg-brand-gradient p-[2px]", className)}>{avatar}</span>
  );
}
