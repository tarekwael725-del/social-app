import { useCallback, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { FaRegBookmark, FaTableCells } from "react-icons/fa6";
import { Navigate, useParams } from "react-router-dom";
import {
  getBookmarks,
  getMyProfile,
  getUserPosts,
  getUserProfile,
  toggleFollow,
  uploadProfilePhoto,
} from "../api/users.api";
import ErrorState from "../components/common/ErrorState";
import Loader from "../components/common/Loader";
import CreatePost from "../components/posts/CreatePost";
import PostDialog from "../components/profile/PostDialog";
import PostGrid from "../components/profile/PostGrid";
import ProfileHeader from "../components/profile/ProfileHeader";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../lib/errors";
import { queryKeys } from "../lib/queryKeys";
import { shareLink } from "../lib/share";

const TABS = [
  { id: "posts", label: "POSTS", icon: FaTableCells, ownerOnly: false },
  { id: "saved", label: "SAVED", icon: FaRegBookmark, ownerOnly: true },
];

export default function Profile() {
  const { id } = useParams();
  const { userId: myId } = useAuth();
  const isMe = !id || id === myId;

  const queryClient = useQueryClient();
  const [tab, setTab] = useState("posts");
  const [selectedPostId, setSelectedPostId] = useState(null);
  const closeDialog = useCallback(() => setSelectedPostId(null), []);

  const {
    data: user,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: isMe ? queryKeys.profile.me() : queryKeys.profile.byId(id),
    queryFn: () => (isMe ? getMyProfile() : getUserProfile(id)),
    select: (res) => res?.data?.data?.user,
  });

  const { data: posts = [] } = useQuery({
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

  // Visiting /profile/<my id> should show the editable version of my profile.
  if (id && id === myId) return <Navigate to="/profile" replace />;
  if (isLoading) return <Loader />;
  if (isError) return <ErrorState error={error} onRetry={refetch} />;

  const isFollowing = Boolean(user?.followers?.some((follower) => (follower?._id ?? follower) === myId));
  const list = tab === "saved" ? bookmarks : posts;
  const selectedPost = selectedPostId ? list.find((post) => post._id === selectedPostId) : null;

  function handlePhotoSelected(file) {
    const formData = new FormData();
    formData.append("photo", file);
    uploadPhoto.mutate(formData);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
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

      <div role="tablist" className="border-t border-gray-300 flex justify-center gap-12 text-xs font-semibold tracking-widest">
        {TABS.filter((t) => isMe || !t.ownerOnly).map(({ id: tabId, label, icon: Icon }) => (
          <button
            key={tabId}
            type="button"
            role="tab"
            aria-selected={tab === tabId}
            onClick={() => setTab(tabId)}
            className={`flex items-center gap-2 py-3 -mt-px ${tab === tabId ? "border-t border-black" : "text-gray-400"}`}
          >
            <Icon /> {label}
          </button>
        ))}
      </div>

      {isMe && tab === "posts" && (
        <div className="pt-4">
          <CreatePost />
        </div>
      )}

      {tab === "saved" && bookmarksLoading ? (
        <Loader />
      ) : (
        <PostGrid
          posts={list}
          emptyMessage={tab === "saved" ? "No saved posts yet" : "No posts yet"}
          onSelect={(post) => setSelectedPostId(post._id)}
        />
      )}

      {selectedPost && <PostDialog post={selectedPost} onClose={closeDialog} />}
    </div>
  );
}
