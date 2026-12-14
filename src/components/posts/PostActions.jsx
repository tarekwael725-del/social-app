import { Link } from "react-router-dom";
import { FaRegComment, FaRegPaperPlane } from "react-icons/fa";
import { FaHeart, FaRegHeart } from "react-icons/fa6";

export default function PostActions({ postId, isLiked, likesCount, commentsCount, onLike, isLiking, onShare }) {
  return (
    <div className="flex items-center gap-5 px-3 pt-3">
      <button
        type="button"
        onClick={onLike}
        disabled={isLiking}
        aria-pressed={isLiked}
        aria-label={isLiked ? "Unlike" : "Like"}
        className="flex items-center gap-2 hover:opacity-60 transition disabled:opacity-60"
      >
        {isLiked ? <FaHeart className="text-2xl text-red-500" /> : <FaRegHeart className="text-2xl" />}
        <span className="text-sm font-semibold">{likesCount ?? 0}</span>
      </button>

      <Link
        to={`/posts/${postId}`}
        aria-label="View comments"
        className="flex items-center gap-2 hover:opacity-60 transition"
      >
        <FaRegComment className="text-2xl" />
        <span className="text-sm font-semibold">{commentsCount ?? 0}</span>
      </Link>

      <button type="button" onClick={onShare} aria-label="Share post" className="hover:opacity-60 transition">
        <FaRegPaperPlane className="text-2xl" />
      </button>
    </div>
  );
}
