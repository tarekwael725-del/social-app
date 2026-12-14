import { Link } from "react-router-dom";
import { fromNow } from "../../lib/dayjs";
import UserAvatar from "../common/UserAvatar";

export default function PostHeader({ user, createdAt, isOwner, children }) {
  const profilePath = isOwner ? "/profile" : `/profile/${user?._id}`;

  return (
    <div className="flex items-center gap-3 px-3 py-3">
      <Link to={profilePath} aria-label={`View ${user?.name ?? "user"}'s profile`}>
        <UserAvatar user={user} ring />
      </Link>
      <div className="flex items-center gap-2 min-w-0">
        <Link to={profilePath} className="font-semibold text-sm truncate hover:underline">
          {user?.name}
        </Link>
        <time dateTime={createdAt} className="text-gray-400 text-xs shrink-0">
          • {fromNow(createdAt)}
        </time>
      </div>
      {children && <div className="ml-auto">{children}</div>}
    </div>
  );
}
