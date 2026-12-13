import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FaBookmark, FaRegBookmark, FaRegComment, FaRegPaperPlane, FaPen } from "react-icons/fa";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdDelete } from "react-icons/md";
import { Button, Dropdown, Header, Label, Separator } from "@heroui/react";
import Showcomment from "../Showcomment/Showcomment";
import Editpost from "../Editpost/Editpost";

dayjs.extend(relativeTime);

export default function Cardpost({ post }) {
  const queryclient = useQueryClient();
  const myId = localStorage.getItem("userid");
  const isLikedByMe = post.likes?.includes(myId);
  const isMyPost = post.user._id === myId;
  const [Isopen, setisopen] = useState(false);

  const { mutate } = useMutation({
    mutationFn: () =>
      axios.put(
        `https://route-posts.routemisr.com/posts/${post._id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
          },
        }
      ),
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["allposts"] });
      queryclient.invalidateQueries({ queryKey: ["getdetails"] });
    },
  });

  async function bookmark() {
    return await axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}/bookmark`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
        },
      }
    );
  }

  const { isPending: isPending1, mutate: br1 } = useMutation({
    mutationFn: bookmark,
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["allposts"] });
      queryclient.invalidateQueries({ queryKey: ["getdetails"] });
    },
  });

  async function deleteposts() {
    return await axios.delete(
      `https://route-posts.routemisr.com/posts/${post._id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
        },
      }
    );
  }

  const { isPending: isPending2, mutate: br2 } = useMutation({
    mutationFn: deleteposts,
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["allposts"] });
      queryclient.invalidateQueries({ queryKey: ["getdetails"] });
    },
  });

  function handleMenuAction(key) {
    if (key === "bookmarked" && !isPending1) br1();
    if (key === "delete-post" && !isPending2) br2();
    if (key === "edit-post") setisopen(true);
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white text-black border border-gray-200 rounded-md">
      <div className="flex items-center gap-3 px-3 py-3">
        <div className="p-0.5 rounded-full bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600">
          <img
            className="w-9 h-9 rounded-full object-cover border-2 border-white"
            src={post.user.photo}
            alt=""
          />
        </div>

        <div className="flex items-center gap-2">
          <h4 className="font-semibold text-sm">{post.user.name}</h4>
          <span className="text-gray-400 text-xs">
            • {dayjs(post.createdAt).fromNow()}
          </span>
        </div>

        <div className="ml-auto">
          <Dropdown>
            <Button isIconOnly aria-label="Menu" variant="secondary">
              <BsThreeDotsVertical />
            </Button>
            <Dropdown.Popover>
              <Dropdown.Menu onAction={handleMenuAction}>
                <Dropdown.Section>
                  <Header>Actions</Header>

                  {isMyPost && (
                    <Dropdown.Item id="edit-post" textValue="Edit post">
                      <div className="flex items-center justify-between gap-4 w-full text-black">
                        <Label>Edit post</Label>
                        <FaPen />
                      </div>
                    </Dropdown.Item>
                  )}

                  <Dropdown.Item id="bookmarked" textValue="Save post">
                    <div className="flex items-center justify-between gap-4 w-full text-black">
                      <Label>{post.bookmarked ? "Unsave post" : "Save post"}</Label>
                      {post.bookmarked ? <FaBookmark /> : <FaRegBookmark />}
                    </div>
                  </Dropdown.Item>
                </Dropdown.Section>

                {isMyPost && (
                  <>
                    <Separator />
                    <Dropdown.Section>
                      <Dropdown.Item
                        id="delete-post"
                        textValue="Delete post"
                        variant="danger"
                      >
                        <div className="flex items-center justify-between gap-4 w-full">
                          <Label>Delete post</Label>
                          <MdDelete />
                        </div>
                      </Dropdown.Item>
                    </Dropdown.Section>
                  </>
                )}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </div>

      {post.image ? (
        <NavLink to={`/postdetails/${post._id}`}>
          <img
            src={post.image}
            alt="post"
            className="w-full aspect-square object-cover"
          />
        </NavLink>
      ) : null}

      <div className="flex items-center gap-5 px-3 pt-3">
        <button
          onClick={() => mutate()}
          className="flex items-center gap-2 hover:opacity-60 transition"
        >
          {isLikedByMe ? (
            <FaHeart className="text-2xl text-red-500" />
          ) : (
            <FaRegHeart className="text-2xl" />
          )}
          <span className="text-sm font-semibold">{post.likesCount}</span>
        </button>

        <NavLink
          to={`/postdetails/${post._id}`}
          className="flex items-center gap-2 hover:opacity-60 transition"
        >
          <FaRegComment className="text-2xl" />
          <span className="text-sm font-semibold">{post.commentsCount}</span>
        </NavLink>

        <button className="hover:opacity-60 transition" aria-label="Share">
          <FaRegPaperPlane className="text-2xl" />
        </button>
      </div>

      {post.body ? (
        <NavLink
          to={`/postdetails/${post._id}`}
          className="block px-3 pt-2 text-sm text-black"
        >
          <span className="font-semibold mr-1">{post.user.name}</span>
          {post.body}
        </NavLink>
      ) : null}

]      {post.commentsCount > 0 ? (
        <NavLink
          to={`/postdetails/${post._id}`}
          className="block px-3 pt-1 text-sm text-gray-500"
        >
          View all {post.commentsCount} comments
        </NavLink>
      ) : null}

\      {post.topComment ? (
        <div className="px-3 pt-1">
          <Showcomment comment={post.topComment} />
        </div>
      ) : null}

      <div className="pb-3" />

      {isMyPost && Isopen && (
        <Editpost post={post} isOpen={Isopen} onClose={() => setisopen(false)} />
      )}
    </div>
  );
}