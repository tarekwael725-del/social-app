import { useCallback, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bookmark, Grid3x3, ImagePlus } from "lucide-react";
import { Navigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import {
  getBookmarks,
  getMyProfile,
  getUserPosts,
  getUserProfile,
  toggleFollow,
  uploadProfilePhoto,
} from "../api/users.api";
import PageContainer from "../components/layout/PageContainer";
import PostDialog from "../components/profile/PostDialog";
import PostGrid from "../components/profile/PostGrid";
import ProfileHeader from "../components/profile/ProfileHeader";
import ProfileSkeleton from "../components/profile/ProfileSkeleton";
import ProfileTabs from "../components/profile/ProfileTabs";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import ErrorState from "../components/ui/ErrorState";
import Skeleton from "../components/ui/Skeleton";
import { useAuth } from "../hooks/useAuth";
import { useComposer } from "../hooks/useComposer";
import { getErrorMessage } from "../lib/errors";
import { queryKeys } from "../lib/queryKeys";
import { shareLink } from "../lib/share";

const TABS = [
  { id: "posts", label: "Posts", icon: Grid3x3 },
  { id: "saved", label: "Saved", icon: Bookmark },
];

function GridSkeleton() {
  return (
    <div className="grid grid-cols-3 gap-1 sm:gap-2">
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className="aspect-square rounded-xl" />
      ))}
    </div>
  );
}

export default function Profile() {
  const { id } = useParams();
  const { userId: myId } = useAuth();
  const { openComposer } = useComposer();
  const isMe = !id || id === myId;

  const queryClient = useQueryClient();
  const [tab, setTab] = useState("posts");
  const [selectedPostId, setSelectedPostId] = useState(null);
  const closeDialog = useCallback(() => setSelectedPostId(null), []);

  const { data: profile, isLoading, isError, error, refetch } = useQuery({
    queryKey: isMe ? queryKeys.profile.me() : queryKeys.profile.byId(id),
    queryFn: () => (isMe ? getMyProfile() : getUserProfile(id)),
    select: (res) => res?.data?.data,
  });
  const user = profile?.user;

  const { data: posts = [], isLoading: postsLoading } = useQuery({
    queryKey: queryKeys.posts.byUser(user?._id),
    queryFn: () => getUserPosts(user._id),
    select: (res) => res?.data?.data?.posts ?? [],
    enabled: Boolean(user?._id),
  });

  const { data: bookmarks = [], isLoading: bookmarksLoading } = useQuery({
    queryKey: queryKeys.posts.bookmarks(),
    queryFn: getBookmarks,
    select: (res) => res?.data?.data?.bookmarks ?? [],
    enabled: isMe && tab === "saved",
  });

  const uploadPhoto = useMutation({
    mutationFn: uploadProfilePhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.profile.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
      toast.success("Profile photo updated");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const follow = useMutation({
    mutationFn: () => toggleFollow(user._id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.profile.all }),
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  // Visiting /profile/<my id> shows the editable version of my profile.
  if (id && id === myId) return <Navigate to="/profile" replace />;

  if (isLoading) {
    return (
      <PageContainer>
        <ProfileSkeleton />
      </PageContainer>
    );
  }

  if (isError) {
    return (
      <PageContainer>
        <Card>
          <ErrorState error={error} onRetry={refetch} />
        </Card>
      </PageContainer>
    );
  }

  // The API sends isFollowing for other users; fall back to the followers list.
  const isFollowing =
    profile?.isFollowing ?? Boolean(user?.followers?.some((follower) => (follower?._id ?? follower) === myId));
  const list = tab === "saved" ? bookmarks : posts;
  const listLoading = tab === "saved" ? bookmarksLoading : postsLoading;
  const selectedPost = selectedPostId ? list.find((post) => post._id === selectedPostId) : null;

  function handlePhotoSelected(file) {
    const formData = new FormData();
    formData.append("photo", file);
    uploadPhoto.mutate(formData);
  }

  let content;
  if (listLoading) {
    content = <GridSkeleton />;
  } else if (list.length === 0 && tab === "saved") {
    content = (
      <Card>
        <EmptyState
          icon={Bookmark}
          title="No saved posts"
          description="Save posts from the menu on any post to find them here."
        />
      </Card>
    );
  } else if (list.length === 0) {
    content = (
      <Card>
        <EmptyState
          icon={ImagePlus}
          title="No posts yet"
          description={isMe ? "Share your first photo or thought." : "When they post, you'll see it here."}
          action={isMe && <Button onClick={openComposer}>Create your first post</Button>}
        />
      </Card>
    );
  } else {
    content = <PostGrid posts={list} onSelect={(post) => setSelectedPostId(post._id)} />;
  }

  return (
    <PageContainer className="space-y-4">
      <ProfileHeader
        user={user}
        postsCount={posts.length}
        isMe={isMe}
        isFollowing={isFollowing}
        isFollowPending={follow.isPending}
        onToggleFollow={() => follow.mutate()}
        isUploading={uploadPhoto.isPending}
        onPhotoSelected={handlePhotoSelected}
        onShare={() => shareLink({ title: user?.name, path: `/profile/${user?._id ?? ""}` })}
      />

      {isMe && <ProfileTabs tabs={TABS} active={tab} onChange={setTab} />}

      {content}

      <PostDialog post={selectedPost} onClose={closeDialog} />
    </PageContainer>
  );
}
