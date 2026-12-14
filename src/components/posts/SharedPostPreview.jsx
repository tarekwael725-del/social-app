import { Link } from "react-router-dom";
import { Repeat2 } from "lucide-react";
import { fromNow } from "../../lib/dayjs";
import SafeImage from "../ui/SafeImage";
import UserAvatar from "../ui/UserAvatar";

/** The original post, shown inside a post that shares it. */
export default function SharedPostPreview({ post }) {
  if (!post) {
    return (
      <div className="mx-4 mt-3 flex items-center gap-2 rounded-xl border border-dashed border-border p-4 text-sm text-muted">
        <Repeat2 className="size-4" /> The original post is no longer available.
      </div>
    );
  }

  return (
    <Link
      to={`/posts/${post._id}`}
      className="mx-4 mt-3 block overflow-hidden rounded-xl border border-border transition hover:bg-surface-hover"
    >
      <div className="flex items-center gap-2.5 px-3 pt-3">
        <UserAvatar user={post.user} size="xs" />
        <span className="truncate text-sm font-semibold">{post.user?.name}</span>
        <time dateTime={post.createdAt} className="shrink-0 text-xs text-muted">
          · {fromNow(post.createdAt)}
        </time>
      </div>
      {post.body && (
        <p dir="auto" className="line-clamp-4 whitespace-pre-line break-words px-3 pt-2 text-sm leading-relaxed">
          {post.body}
        </p>
      )}
      {post.image ? (
        <SafeImage src={post.image} alt="Shared post" loading="lazy" className="mt-3 max-h-96 w-full object-cover" />
      ) : (
        <div className="pb-3" />
      )}
    </Link>
  );
}
