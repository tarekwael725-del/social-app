import { useId } from "react";
import { FaCamera } from "react-icons/fa";
import Spinner from "../common/Spinner";
import UserAvatar from "../common/UserAvatar";

const secondaryButton =
  "px-4 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-semibold transition disabled:opacity-50";
const primaryButton =
  "px-5 py-1.5 rounded-lg bg-[#0095f6] hover:bg-[#1877f2] text-white text-sm font-semibold transition disabled:opacity-50";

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
    <section className="flex flex-col sm:flex-row items-center gap-6 sm:gap-16 py-6">
      <div className="relative">
        <UserAvatar user={user} size="lg" ring />
        {isMe && (
          <>
            <label
              htmlFor={photoInputId}
              aria-label="Change profile photo"
              className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#0095f6] hover:bg-[#1877f2] text-white flex items-center justify-center cursor-pointer border-2 border-white transition"
            >
              {isUploading ? <Spinner /> : <FaCamera />}
            </label>
            <input id={photoInputId} type="file" accept="image/*" hidden onChange={handleFileChange} />
          </>
        )}
      </div>

      <div className="flex-1 w-full">
        <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start">
          <h1 className="text-xl font-light">{user?.username}</h1>
          {isMe ? (
            <label htmlFor={photoInputId} className={`${secondaryButton} cursor-pointer`}>
              Edit photo
            </label>
          ) : (
            <button
              type="button"
              onClick={onToggleFollow}
              disabled={isFollowPending}
              aria-pressed={isFollowing}
              className={isFollowing ? secondaryButton : primaryButton}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          )}
          <button type="button" onClick={onShare} className={secondaryButton}>
            Share profile
          </button>
        </div>

        <dl className="flex justify-center sm:justify-start gap-8 mt-5 text-sm">
          <Stat label="posts" value={postsCount} />
          <Stat label="followers" value={user?.followersCount} />
          <Stat label="following" value={user?.followingCount} />
        </dl>

        <div className="mt-4 text-sm text-center sm:text-left">
          <p className="font-semibold">{user?.name}</p>
          {isMe && user?.email && <p className="text-gray-500">{user.email}</p>}
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex gap-1">
      <dt className="sr-only">{label}</dt>
      <dd>
        <b>{value ?? 0}</b> {label}
      </dd>
    </div>
  );
}
