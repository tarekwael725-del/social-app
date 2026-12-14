import { motion } from "motion/react";
import { Heart, MessageCircle } from "lucide-react";

export default function PostGrid({ posts, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-1 sm:gap-2">
      {posts.map((post, index) => (
        <motion.button
          key={post._id}
          type="button"
          onClick={() => onSelect(post)}
          aria-label="Open post"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: Math.min(index * 0.03, 0.3) }}
          className="group relative aspect-square overflow-hidden rounded-lg bg-default sm:rounded-xl cursor-pointer"
        >
          {post.image ? (
            <img src={post.image} alt="" loading="lazy" className="size-full object-cover transition duration-300 group-hover:scale-105" />
          ) : (
            <span
              dir="auto"
              className="flex size-full items-center justify-center bg-gradient-to-br from-accent-soft to-default p-3 text-center text-xs font-medium leading-snug text-foreground sm:text-sm line-clamp-6"
            >
              {post.body}
            </span>
          )}
          <span className="absolute inset-0 flex items-center justify-center gap-4 bg-black/45 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
            <span className="flex items-center gap-1">
              <Heart className="size-4 fill-current" /> {post.likesCount ?? 0}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="size-4 fill-current" /> {post.commentsCount ?? 0}
            </span>
          </span>
        </motion.button>
      ))}
    </div>
  );
}
