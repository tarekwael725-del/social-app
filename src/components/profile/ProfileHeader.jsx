import { useId } from "react";
import { Camera, Check, Share2, UserPlus } from "lucide-react";
import Button from "../ui/Button";
import Card from "../ui/Card";
import SafeImage from "../ui/SafeImage";
import Spinner from "../ui/Spinner";
import UserAvatar from "../ui/UserAvatar";

export default function ProfileHeader({
  user,
  postsCount,
  isMe,
  isFollowing,
  isFollowPending,
  onToggleFollow,
  isUploading,
  onPhotoSelected,
  onShare,
}) {
  const photoInputId = useId();

  function handleFileChange(event) {
    const file = event.target.files?.[0];
    if (file) onPhotoSelected(file);
    event.target.value = "";
  }

  return (
    <Card className="overflow-hidden">
      {/* Cover banner */}
      <div className="relative h-32 overflow-hidden bg-brand-gradient sm:h-44">
        {user?.cover ? (
          <SafeImage src={user.cover} alt="" className="size-full object-cover" />
        ) : (
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_45%)]" />
        )}
      </div>

      <div className="px-5 pb-5 sm:px-6">
        <div className="-mt-12 flex items-end justify-between gap-3 sm:-mt-16">
          <div className="relative">
            <UserAvatar user={user} size="lg" className="rounded-full ring-4 ring-surface" />
            {isMe && (
              <>
                <label
                  htmlFor={photoInputId}
                  aria-label="Change profile photo"
                  className="absolute bottom-1 right-1 grid size-9 cursor-pointer place-items-center rounded-full bg-accent text-accent-foreground shadow-md ring-4 ring-surface transition hover:scale-105"
                >
                  {isUploading ? <Spinner /> : <Camera className="size-4" />}
                </label>
                <input id={photoInputId} type="file" accept="image/*" hidden onChange={handleFileChange} />
              </>
            )}
          </div>

          <div className="flex gap-2 pb-1">
            <Button variant="outline" size="icon" onClick={onShare} aria-label="Share profile">
              <Share2 className="size-4" />
            </Button>
            {!isMe && (
              <Button
                variant={isFollowing ? "outline" : "gradient"}
                onClick={onToggleFollow}
                isLoading={isFollowPending}
                aria-pressed={isFollowing}
                className="min-w-28"
              >
                {isFollowing ? <Check className="size-4" /> : <UserPlus className="size-4" />}
                {isFollowing ? "Following" : "Follow"}
              </Button>
            )}
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{user?.name}</h1>
          <p className="text-sm text-muted">@{user?.username}</p>
          {isMe && user?.email && <p className="mt-1 text-sm text-muted">{user.email}</p>}
        </div>

        <dl className="mt-5 grid grid-cols-3 divide-x divide-border rounded-xl bg-background-secondary py-3 text-center">
          <Stat label="Posts" value={postsCount} />
          <Stat label="Followers" value={user?.followersCount} />
          <Stat label="Following" value={user?.followingCount} />
        </dl>
      </div>
    </Card>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-col-reverse">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="text-lg font-bold tabular-nums">{value ?? 0}</dd>
    </div>
  );
}
