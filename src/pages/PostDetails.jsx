import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, MessagesSquare } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { getComments } from "../api/comments.api";
import { getPost } from "../api/posts.api";
import CommentForm from "../components/comments/CommentForm";
import CommentItem from "../components/comments/CommentItem";
import PageContainer from "../components/layout/PageContainer";
import PostActions from "../components/posts/PostActions";
import PostHeader from "../components/posts/PostHeader";
import PostSkeleton from "../components/posts/PostSkeleton";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import Skeleton from "../components/ui/Skeleton";
import { useAuth } from "../hooks/useAuth";
import { useToggleLike } from "../hooks/usePostMutations";
import { queryKeys } from "../lib/queryKeys";
import { shareLink } from "../lib/share";

function CommentsSkeleton() {
  return (
    <div className="space-y-3 p-4">
      {[0, 1].map((i) => (
        <div key={i} className="flex gap-2.5">
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="h-14 flex-1 rounded-2xl" />
        </div>
      ))}
    </div>
  );
}

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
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

  const isOwner = post?.user?._id === userId;
  const isLiked = Boolean(userId && post?.likes?.includes(userId));

  return (
    <PageContainer>
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="-ml-1 mb-3 text-muted">
        <ArrowLeft className="size-4" /> Back
      </Button>

      {isLoading ? (
        <PostSkeleton />
      ) : isError || !post ? (
        <Card>
          <ErrorState error={error ?? { message: "This post is no longer available." }} onRetry={refetch} />
        </Card>
      ) : (
        <Card as="article" className="overflow-hidden">
          <PostHeader user={post.user} createdAt={post.createdAt} isOwner={isOwner} />

          {post.body && (
            <p dir="auto" className="whitespace-pre-line break-words px-4 pt-3 text-base leading-relaxed">
              {post.body}
            </p>
          )}
          {post.image && (
            <div className="mt-3 px-4">
              <img src={post.image} alt="Post" className="w-full rounded-xl border border-border object-cover" />
            </div>
          )}

          <div className="mt-2 border-b border-border">
            <PostActions
              postId={post._id}
              isLiked={isLiked}
              likesCount={post.likesCount}
              commentsCount={post.commentsCount}
              isLiking={like.isPending}
              onLike={() => like.mutate(post._id)}
              onShare={() => shareLink({ title: post.user?.name, path: `/posts/${post._id}` })}
            />
          </div>

          <section aria-label="Comments">
            <h2 className="px-4 pt-4 text-sm font-semibold">Comments</h2>
            {commentsLoading ? (
              <CommentsSkeleton />
            ) : comments.length === 0 ? (
              <EmptyState
                icon={MessagesSquare}
                title="No comments yet"
                description="Start the conversation."
                className="py-8"
              />
            ) : (
              <div className="py-1">
                {comments.map((comment) => (
                  <CommentItem key={comment._id} comment={comment} />
                ))}
              </div>
            )}
          </section>

          <div className="border-t border-border">
            <CommentForm postId={id} />
          </div>
        </Card>
      )}
    </PageContainer>
  );
}
