import { useQuery } from "@tanstack/react-query";
import { Newspaper } from "lucide-react";
import { getPosts } from "../api/posts.api";
import PageContainer from "../components/layout/PageContainer";
import PageTitle from "../components/layout/PageTitle";
import ComposerPrompt from "../components/posts/ComposerPrompt";
import PostCard from "../components/posts/PostCard";
import PostSkeleton from "../components/posts/PostSkeleton";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import { useComposer } from "../hooks/useComposer";
import { queryKeys } from "../lib/queryKeys";

export default function Home() {
  const { openComposer } = useComposer();
  const { data: posts = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.posts.feed(),
    queryFn: getPosts,
    select: (res) => res?.data?.data?.posts ?? [],
  });

  return (
    <PageContainer>
      <PageTitle title="Home" description="Latest posts from the community" />

      <div className="space-y-4">
        <ComposerPrompt />

        {isLoading ? (
          <>
            <PostSkeleton />
            <PostSkeleton withImage={false} />
          </>
        ) : isError ? (
          <Card>
            <ErrorState error={error} onRetry={refetch} />
          </Card>
        ) : posts.length === 0 ? (
          <Card>
            <EmptyState
              icon={Newspaper}
              title="No posts yet"
              description="Be the first to share something with the community."
              action={<Button onClick={openComposer}>Create a post</Button>}
            />
          </Card>
        ) : (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        )}
      </div>
    </PageContainer>
  );
}
