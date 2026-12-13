// src/Components/Profile/Profile.jsx
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { FaCamera, FaSpinner } from "react-icons/fa";
import { FaRegBookmark, FaTableCells } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import Loader from "../Loader/Loader";
import Createpost from "../Createpost/Createpost";
import Cardpost from "../Cardpost/Cardpost";

const BASE = "https://route-posts.routemisr.com/users";

const ENDPOINTS = {
  me: () => `${BASE}/profile-data`,
  user: (id) => `${BASE}/${id}/profile`,
  userPosts: (id) => `${BASE}/${id}/posts`,
  bookmarks: () => `${BASE}/bookmarks`,
  follow: (id) => `${BASE}/${id}/follow`,
  uploadPhoto: () => `${BASE}/upload-photo`,
};
const PHOTO_FIELD = "photo";

const authHeaders = () => ({
  headers: { Authorization: `Bearer ${localStorage.getItem("usertoken")}` },
});

export default function Profile() {
  const { id } = useParams();
  const isMe = !id;
  const myId = localStorage.getItem("userid");
  const queryClient = useQueryClient();
  const [tab, setTab] = useState("posts");
  const [selectedPost, setSelectedPost] = useState(null);

  const { data: user, isLoading, isError, error } = useQuery({
    queryKey: ["profile", id ?? "me"],
    queryFn: () => axios.get(id ? ENDPOINTS.user(id) : ENDPOINTS.me(), authHeaders()),
    select: (res) => res?.data?.data?.user,
  });

  // المفاتيح بتبدأ بـ "allposts" عشان Cardpost لما يعمل invalidate يحدّثها
  const { data: posts = [] } = useQuery({
    queryKey: ["allposts", "user", user?._id],
    queryFn: () => axios.get(ENDPOINTS.userPosts(user._id), authHeaders()),
    select: (res) => res?.data?.data?.posts ?? [],
    enabled: !!user?._id,
  });

  const { data: bookmarks = [] } = useQuery({
    queryKey: ["allposts", "bookmarks"],
    queryFn: () => axios.get(ENDPOINTS.bookmarks(), authHeaders()),
    select: (res) => res?.data?.data?.bookmarks ?? [],
    enabled: isMe && tab === "saved",
  });

  const { mutate: uploadPhoto, isPending: isUploading } = useMutation({
    mutationFn: (formdata) =>
      axios.put(ENDPOINTS.uploadPhoto(), formdata, authHeaders()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      queryClient.invalidateQueries({ queryKey: ["allposts"] });
      toast.success("Profile photo updated");
    },
    onError: (e) => toast.error(e.response?.data?.message || e.message),
  });

  const { mutate: toggleFollow, isPending: isFollowPending } = useMutation({
    mutationFn: () => axios.put(ENDPOINTS.follow(user._id), {}, authHeaders()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["profile"] }),
    onError: (e) => toast.error(e.response?.data?.message || e.message),
  });

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <div className="pt-24 text-center text-black bg-white min-h-screen">
        {error.response?.data?.message || error.message}
      </div>
    );

  const isFollowing = user?.followers?.some((f) => (f?._id ?? f) === myId);
  const list = tab === "saved" ? bookmarks : posts;
  const openedPost = selectedPost
    ? list.find((p) => p._id === selectedPost._id)
    : null;

  function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const formdata = new FormData();
    formdata.append(PHOTO_FIELD, file);
    uploadPhoto(formdata);
    e.target.value = "";
  }

  function shareProfile() {
    const link = `${window.location.origin}/profile/${user?._id ?? ""}`;
    if (navigator.share) {
      navigator.share({ title: user?.name, url: link }).catch(() => {});
    } else {
      navigator.clipboard.writeText(link);
      toast.success("Profile link copied");
    }
  }

  const btn =
    "px-4 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm font-semibold transition";

  return (
    <div className="bg-white text-black min-h-screen pt-20 pb-16">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-16 py-6">
          <div className="relative">
            <div className="p-[3px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
              <img
                src={user?.photo}
                alt={user?.name}
                className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-white"
              />
            </div>
            {isMe && (
              <>
                <label
                  htmlFor="profile-photo"
                  aria-label="Change profile photo"
                  className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#0095f6] hover:bg-[#1877f2] text-white flex items-center justify-center cursor-pointer border-2 border-white transition"
                >
                  {isUploading ? <FaSpinner className="animate-spin" /> : <FaCamera />}
                </label>
                <input
                  id="profile-photo"
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handlePhotoChange}
                />
              </>
            )}
          </div>

          <div className="flex-1 w-full">
            <div className="flex flex-wrap items-center gap-3 justify-center sm:justify-start">
              <h1 className="text-xl font-light">{user?.username}</h1>
              {isMe ? (
                <label htmlFor="profile-photo" className={`${btn} cursor-pointer`}>
                  Edit photo
                </label>
              ) : (
                <button
                  onClick={() => toggleFollow()}
                  disabled={isFollowPending}
                  className={
                    isFollowing
                      ? `${btn} disabled:opacity-50`
                      : "px-5 py-1.5 rounded-lg bg-[#0095f6] hover:bg-[#1877f2] text-white text-sm font-semibold transition disabled:opacity-50"
                  }
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>
              )}
              <button onClick={shareProfile} className={btn}>
                Share profile
              </button>
            </div>

            <div className="flex justify-center sm:justify-start gap-8 mt-5 text-sm">
              <span><b>{posts.length}</b> posts</span>
              <span><b>{user?.followersCount ?? 0}</b> followers</span>
              <span><b>{user?.followingCount ?? 0}</b> following</span>
            </div>

            <div className="mt-4 text-sm text-center sm:text-left">
              <p className="font-semibold">{user?.name}</p>
              {user?.email && <p className="text-gray-500">{user.email}</p>}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-300 flex justify-center gap-12 text-xs font-semibold tracking-widest">
          <button
            onClick={() => setTab("posts")}
            className={`flex items-center gap-2 py-3 -mt-px ${
              tab === "posts" ? "border-t border-black" : "text-gray-400"
            }`}
          >
            <FaTableCells /> POSTS
          </button>
          {isMe && (
            <button
              onClick={() => setTab("saved")}
              className={`flex items-center gap-2 py-3 -mt-px ${
                tab === "saved" ? "border-t border-black" : "text-gray-400"
              }`}
            >
              <FaRegBookmark /> SAVED
            </button>
          )}
        </div>

        {isMe && tab === "posts" && (
          <div className="pt-4">
            <Createpost />
          </div>
        )}

        {/* Grid: 3 في الصف */}
        {list.length === 0 ? (
          <p className="text-center text-gray-500 py-16">
            {tab === "saved" ? "No saved posts yet" : "No posts yet"}
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-1 py-4">
            {list.map((post) => (
              <button
                key={post._id}
                onClick={() => setSelectedPost(post)}
                aria-label="Open post"
                className="group relative block aspect-square bg-gray-100 overflow-hidden"
              >
                {post.image ? (
                  <img src={post.image} alt="post" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-3 text-sm text-center text-gray-700">
                    {post.body}
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Post modal */}
      {openedPost && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex justify-center items-start overflow-y-auto px-4 py-10"
          onClick={() => setSelectedPost(null)}
        >
          <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedPost(null)}
              aria-label="Close"
              className="text-white text-3xl mb-2 ml-auto block"
            >
              <IoCloseSharp />
            </button>
            <Cardpost post={openedPost} />
          </div>
        </div>
      )}
    </div>
  );
}