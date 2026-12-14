import { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { useAuth } from "../../hooks/useAuth";
import { useDeletePost, useToggleBookmark, useToggleLike } from "../../hooks/usePostMutations";
import { shareLink } from "../../lib/share";
import CommentItem from "../comments/CommentItem";
import EditPostModal from "./EditPostModal";
import PostActions from "./PostActions";
import PostHeader from "./PostHeader";
import PostMenu from "./PostMenu";

export default function PostCard({ post }) {
  const { userId } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const like = useToggleLike();
  const bookmark = useToggleBookmark();
  const remove = useDeletePost();

  const postPath = `/posts/${post._id}`;
  const isOwner = post.user?._id === userId;
  const isLiked = Boolean(userId && post.likes?.includes(userId));

  async function handleDelete() {
    const { isConfirmed } = await Swal.fire({
      title: "Delete this post?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#ef4444",
    });
    if (isConfirmed) remove.mutate(post._id);
  }

  return (
    <article className="w-full max-w-md mx-auto bg-white border border-gray-200 rounded-md">
      <PostHeader user={post.user} createdAt={post.createdAt} isOwner={isOwner}>
        <PostMenu
          isOwner={isOwner}
          isBookmarked={post.bookmarked}
          onEdit={() => setIsEditing(true)}
          onToggleBookmark={() => !bookmark.isPending && bookmark.mutate(post._id)}
          onDelete={() => !remove.isPending && handleDelete()}
        />
      </PostHeader>

      {post.image && (
        <Link to={postPath}>
          <img src={post.image} alt="Post" loading="lazy" className="w-full aspect-square object-cover" />
        </Link>
      )}

      <PostActions
        postId={post._id}
        isLiked={isLiked}
        likesCount={post.likesCount}
        commentsCount={post.commentsCount}
        isLiking={like.isPending}
        onLike={() => like.mutate(post._id)}
        onShare={() => shareLink({ title: post.user?.name, path: postPath })}
      />

      {post.body && (
        <p className="px-3 pt-2 text-sm whitespace-pre-line break-words">
          <span className="font-semibold mr-1">{post.user?.name}</span>
          {post.body}
        </p>
      )}

      {post.commentsCount > 0 && (
        <Link to={postPath} className="block px-3 pt-1 text-sm text-gray-500 hover:underline">
          View all {post.commentsCount} comments
        </Link>
      )}

      {post.topComment && (
        <div className="pt-1">
          <CommentItem comment={post.topComment} />
        </div>
      )}

      <div className="pb-3" />

      {isOwner && isEditing && (
        <EditPostModal post={post} isOpen={isEditing} onClose={() => setIsEditing(false)} />
      )}
    </article>
  );
}
