import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { cn } from "../../lib/cn";

export default function LikeButton({ isLiked, count, onToggle, disabled }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-pressed={isLiked}
      aria-label={isLiked ? "Unlike" : "Like"}
      className={cn(
        "group inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition",
        isLiked ? "text-like hover:bg-like/10" : "text-muted hover:bg-like/10 hover:text-like"
      )}
    >
      {/* key changes when liked, so the heart re-mounts and plays the pop */}
      <motion.span
        key={String(isLiked)}
        initial={isLiked ? { scale: 0.4 } : false}
        animate={{ scale: [null, 1.3, 1] }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="grid"
      >
        <Heart className={cn("size-5", isLiked && "fill-current")} />
      </motion.span>
      <span className="tabular-nums">{count ?? 0}</span>
    </button>
  );
}
