import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getComments } from "../api/comments.api";
import { getPost } from "../api/posts.api";
import CommentForm from "../components/comments/CommentForm";
import CommentItem from "../components/comments/CommentItem";
import ErrorState from "../components/common/ErrorState";
import Loader from "../components/common/Loader";
import PostActions from "../components/posts/PostActions";
import PostHeader from "../components/posts/PostHeader";
import { useAuth } from "../hooks/useAuth";
import { useToggleLike } from "../hooks/usePostMutations";
import { queryKeys } from "../lib/queryKeys";
import { shareLink } from "../lib/share";

export default function PostDetails() {
  const { id } = useParams();
  const { userId } = useAuth();
  const like = useToggleLike();

  const { data: post, isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.posts.detail(id),
    queryFn: () => getPost(id),
    select: (res) => res?.data?.data?.post ?? res?.data?.data,
  });

  const { data: comments = [], isLoading: commentsLoading } = useQuery({
    queryKey: queryKeys.comments(id),
    queryFn: () => getComments(id),
    select: (res) => res?.data?.data?.comments ?? [],
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState error={error} onRetry={refetch} />;
  if (!post) return <ErrorState error={{ message: "This post is no longer available." }} />;

  const isOwner = post.user?._id === userId;
  const isLiked = Boolean(userId && post.likes?.includes(userId));

  return (
    <div className="px-2 py-6">
      <article className="w-full max-w-md mx-auto bg-white border border-gray-200 rounded-md">
        <PostHeader user={post.user} createdAt={post.createdAt} isOwner={isOwner} />

        {post.image && <img src={post.image} alt="Post" className="w-full aspect-square object-cover" />}

        <PostActions
          postId={post._id}
          isLiked={isLiked}
          likesCount={post.likesCount}
          commentsCount={post.commentsCount}
          isLiking={like.isPending}
          onLike={() => like.mutate(post._id)}
          onShare={() => shareLink({ title: post.user?.name, path: `/posts/${post._id}` })}
        />

        {post.body && (
          <p className="px-3 pt-2 text-sm whitespace-pre-line break-words">
            <span className="font-semibold mr-1">{post.user?.name}</span>
            {post.body}
          </p>
        )}

        <section aria-label="Comments" className="pt-2">
          {commentsLoading ? (
            <p className="px-3 py-2 text-sm text-gray-400">Loading comments...</p>
          ) : comments.length === 0 ? (
            <p className="px-3 py-2 text-sm text-gray-400">No comments yet. Start the conversation.</p>
          ) : (
            comments.map((comment) => <CommentItem key={comment._id} comment={comment} />)
          )}
        </section>

        <div className="border-t border-gray-200 mt-2">
          <CommentForm postId={id} />
        </div>
      </article>
    </div>
  );
}
