import { Link } from "react-router-dom";
import { MessageCircle, Send } from "lucide-react";
import LikeButton from "./LikeButton";

const action =
  "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted transition";

export default function PostActions({ postId, isLiked, likesCount, commentsCount, onLike, isLiking, onShare }) {
  return (
    <div className="flex items-center gap-1 px-2 py-1.5">
      <LikeButton isLiked={isLiked} count={likesCount} onToggle={onLike} disabled={isLiking} />

      <Link
        to={`/posts/${postId}`}
        aria-label="View comments"
        className={`${action} hover:bg-accent-soft hover:text-accent`}
      >
        <MessageCircle className="size-5" />
        <span className="tabular-nums">{commentsCount ?? 0}</span>
      </Link>

      <button
        type="button"
        onClick={onShare}
        aria-label="Share post"
        className={`${action} ml-auto hover:bg-accent-soft hover:text-accent`}
      >
        <Send className="size-5" />
      </button>
    </div>
  );
}
