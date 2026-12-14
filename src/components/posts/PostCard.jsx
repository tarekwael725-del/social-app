import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useDeletePost, useToggleBookmark, useToggleLike } from "../../hooks/usePostMutations";
import { shareLink } from "../../lib/share";
import CommentItem from "../comments/CommentItem";
import Card from "../ui/Card";
import ConfirmDialog from "../ui/ConfirmDialog";
import EditPostModal from "./EditPostModal";
import PostActions from "./PostActions";
import PostHeader from "./PostHeader";
import PostMenu from "./PostMenu";

export default function PostCard({ post }) {
  const { userId } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const like = useToggleLike();
  const bookmark = useToggleBookmark();
  const remove = useDeletePost();

  const postPath = `/posts/${post._id}`;
  const isOwner = post.user?._id === userId;
  const isLiked = Boolean(userId && post.likes?.includes(userId));

  return (
    <Card
      as={motion.article}
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden"
    >
      <PostHeader user={post.user} createdAt={post.createdAt} isOwner={isOwner}>
        <PostMenu
          isOwner={isOwner}
          isBookmarked={post.bookmarked}
          onEdit={() => setIsEditing(true)}
          onToggleBookmark={() => !bookmark.isPending && bookmark.mutate(post._id)}
          onDelete={() => setIsConfirmingDelete(true)}
        />
      </PostHeader>

      {post.body && (
        <p dir="auto" className="whitespace-pre-line break-words px-4 pt-3 text-[15px] leading-relaxed">
          {post.body}
        </p>
      )}

      {post.image && (
        <Link to={postPath} className="mt-3 block px-4">
          <img
            src={post.image}
            alt="Post"
            loading="lazy"
            className="max-h-[560px] w-full rounded-xl border border-border object-cover transition hover:brightness-95"
          />
        </Link>
      )}

      <div className="mt-2">
        <PostActions
          postId={post._id}
          isLiked={isLiked}
          likesCount={post.likesCount}
          commentsCount={post.commentsCount}
          isLiking={like.isPending}
          onLike={() => like.mutate(post._id)}
          onShare={() => shareLink({ title: post.user?.name, path: postPath })}
        />
      </div>

      {post.topComment && (
        <div className="border-t border-border bg-background-secondary/60 px-1 py-1">
          <CommentItem comment={post.topComment} compact />
          {post.commentsCount > 1 && (
            <Link to={postPath} className="block px-3 pb-2 text-xs font-medium text-muted hover:text-accent">
              View all {post.commentsCount} comments
            </Link>
          )}
        </div>
      )}

      {isOwner && isEditing && (
        <EditPostModal post={post} isOpen={isEditing} onClose={() => setIsEditing(false)} />
      )}

      <ConfirmDialog
        isOpen={isConfirmingDelete}
        onClose={() => setIsConfirmingDelete(false)}
        onConfirm={() => remove.mutate(post._id, { onSuccess: () => setIsConfirmingDelete(false) })}
        isPending={remove.isPending}
        title="Delete this post?"
        description="This can't be undone. The post will be removed from your profile and the feed."
        confirmLabel="Delete"
      />
    </Card>
  );
}
