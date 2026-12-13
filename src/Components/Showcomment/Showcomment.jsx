import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export default function Showcomment({ comment }) {
  return (
    <div className="flex items-start gap-3 px-3 py-2 text-black">
      <img
        className="w-8 h-8 rounded-full object-cover shrink-0"
        src={comment.commentCreator?.photo || undefined}
        alt=""
      />

      <div className="flex flex-col flex-1 min-w-0">
        <p className="text-sm break-words">
          <span className="font-semibold mr-1">
            {comment.commentCreator?.name}
          </span>
          {comment.content}
        </p>

        {comment.image && (
          <img
            src={comment.image}
            alt="comment"
            className="mt-2 w-32 rounded-lg object-cover border border-gray-200"
          />
        )}

        <span className="text-xs text-gray-400 mt-1">
          {dayjs(comment.createdAt).fromNow()}
        </span>
      </div>
    </div>
  );
}