import { Link } from "react-router-dom";
import { fromNow } from "../../lib/dayjs";
import UserAvatar from "../ui/UserAvatar";

export default function PostHeader({ user, createdAt, isOwner, children }) {
  const profilePath = isOwner ? "/profile" : `/profile/${user?._id}`;

  return (
    <div className="flex items-center gap-3 px-4 pt-4">
      <Link to={profilePath} aria-label={`View ${user?.name ?? "user"}'s profile`} className="rounded-full">
        <UserAvatar user={user} size="md" />
      </Link>
      <div className="min-w-0 flex-1 leading-tight">
        <Link to={profilePath} className="block truncate text-[15px] font-semibold hover:underline">
          {user?.name}
        </Link>
        <time dateTime={createdAt} className="text-xs text-muted">
          {fromNow(createdAt)}
        </time>
      </div>
      {children}
    </div>
  );
}
