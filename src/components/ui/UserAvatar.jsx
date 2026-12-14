import { useState } from "react";
import { cn } from "../../lib/cn";

const SIZES = {
  xs: "size-7 text-[10px]",
  sm: "size-9 text-xs",
  md: "size-11 text-sm",
  lg: "size-24 text-3xl sm:size-32 sm:text-4xl",
};

// The API gives every user without a photo the same generic image.
// Showing their initial on the brand gradient looks better and tells users apart.
const DEFAULT_PHOTO_MARKER = "default-profile";

function hasOwnPhoto(photo) {
  return Boolean(photo) && !photo.includes(DEFAULT_PHOTO_MARKER);
}

export default function UserAvatar({ user, size = "sm", ring = false, className }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const sizeClass = SIZES[size] ?? SIZES.sm;
  const initial = user?.name?.trim()?.[0]?.toUpperCase() ?? "?";
  const showPhoto = hasOwnPhoto(user?.photo) && failedSrc !== user.photo;

  const avatar = showPhoto ? (
    <img
      src={user.photo}
      alt={user?.name ? `${user.name}'s profile photo` : "Profile photo"}
      loading="lazy"
      onError={() => setFailedSrc(user.photo)}
      className={cn(sizeClass, "rounded-full bg-default object-cover", ring && "ring-2 ring-surface")}
    />
  ) : (
    <span
      role="img"
      aria-label={user?.name ? `${user.name}'s profile photo` : "Profile photo"}
      className={cn(
        sizeClass,
        "grid place-items-center rounded-full bg-brand-gradient font-bold text-white",
        ring && "ring-2 ring-surface"
      )}
    >
      {initial}
    </span>
  );

  if (!ring) return <span className={cn("inline-flex shrink-0", className)}>{avatar}</span>;

  return (
    <span className={cn("inline-flex shrink-0 rounded-full bg-brand-gradient p-[2px]", className)}>{avatar}</span>
  );
}
