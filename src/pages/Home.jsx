import { useQuery } from "@tanstack/react-query";
import { getPosts } from "../api/posts.api";
import ErrorState from "../components/common/ErrorState";
import Loader from "../components/common/Loader";
import CreatePost from "../components/posts/CreatePost";
import PostCard from "../components/posts/PostCard";
import { queryKeys } from "../lib/queryKeys";

export default function Home() {
  const { data: posts = [], isLoading, isError, error, refetch } = useQuery({
    queryKey: queryKeys.posts.feed(),
    queryFn: getPosts,
    select: (res) => res?.data?.data?.posts ?? [],
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState error={error} onRetry={refetch} />;

  return (
    <div className="px-2 py-6">
      <CreatePost />
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 py-16">No posts yet. Be the first to share something!</p>
      ) : (
        <div className="max-w-md mx-auto flex flex-col gap-6">
          {posts.map((post) => (
            <PostCard key={post._id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
