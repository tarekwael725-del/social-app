import { useParams } from "react-router-dom";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import axios from "axios";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { FaRegComment, FaRegPaperPlane } from "react-icons/fa";
import { FaRegHeart, FaHeart } from "react-icons/fa6";
import { getdetails } from "../../api/getpostdetails";
import { getcomments } from "../../api/getpostcomments";
import Loader from "../Loader/Loader";
import Showcomment from "../Showcomment/Showcomment";
import Commentcreate from "../Commentcreate/Commentcreate";

dayjs.extend(relativeTime);

export default function Postdetails() {
  const { id } = useParams();
  const queryclient = useQueryClient();
  const myId = localStorage.getItem("userid");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getdetails", id],
    queryFn: () => getdetails({ id }),
    select: (res) => res?.data?.data?.post ?? res?.data?.data,
  });

  const { data: comments } = useQuery({
    queryKey: ["getcomments", id],
    queryFn: () => getcomments({ id }),
    select: (res) => res?.data?.data?.comments,
  });

  const { mutate } = useMutation({
    mutationFn: () =>
      axios.put(
        `https://route-posts.routemisr.com/posts/${id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
          },
        }
      ),
    onSuccess: () => {
      queryclient.invalidateQueries({ queryKey: ["getdetails"] });
      queryclient.invalidateQueries({ queryKey: ["allposts"] });
    },
  });

  if (isLoading) return <Loader />;
  if (isError) return <div className="pt-20 text-center">{error.message}</div>;

  const isLikedByMe = data?.likes?.includes(myId);

  return (
    <div className="bg-white min-h-screen pt-20 pb-16">
      <div className="w-full max-w-md mx-auto bg-white text-black border border-gray-200 rounded-md">
        {/* Header */}
        <div className="flex items-center gap-3 px-3 py-3">
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600">
            <img
              className="w-9 h-9 rounded-full object-cover border-2 border-white"
              src={data?.user?.photo}
              alt=""
            />
          </div>
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-sm">{data?.user?.name}</h4>
            <span className="text-gray-400 text-xs">
              • {dayjs(data?.createdAt).fromNow()}
            </span>
          </div>
        </div>

        {/* Image */}
        {data?.image ? (
          <img
            src={data.image}
            alt="post"
            className="w-full aspect-square object-cover"
          />
        ) : null}

        <div className="flex items-center gap-4 px-3 pt-3 text-2xl">
          <button onClick={() => mutate()} className="hover:opacity-60 transition">
            {isLikedByMe ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart />
            )}
          </button>
          <FaRegComment />
          <FaRegPaperPlane />
        </div>

        <p className="px-3 pt-2 text-sm font-semibold">{data?.likesCount} likes</p>

        {data?.body ? (
          <p className="px-3 pt-1 text-sm">
            <span className="font-semibold mr-1">{data?.user?.name}</span>
            {data.body}
          </p>
        ) : null}

        <div className="pt-2">
          {comments?.map((comment) => (
            <Showcomment key={comment._id} comment={comment} />
          ))}
        </div>

        <div className="border-t border-gray-200 mt-2">
          <Commentcreate id={id} />
        </div>
      </div>
    </div>
  );
}