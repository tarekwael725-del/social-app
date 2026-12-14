import { fromNow } from "../../lib/dayjs";
import UserAvatar from "../common/UserAvatar";

export default function CommentItem({ comment }) {
  const author = comment.commentCreator;

  return (
    <div className="flex items-start gap-3 px-3 py-2">
      <UserAvatar user={author} size="sm" />
      <div className="flex flex-col flex-1 min-w-0">
        <p className="text-sm break-words whitespace-pre-line">
          <span className="font-semibold mr-1">{author?.name}</span>
          {comment.content}
        </p>
        {comment.image && (
          <img
            src={comment.image}
            alt="Comment attachment"
            loading="lazy"
            className="mt-2 w-32 rounded-lg object-cover border border-gray-200"
          />
        )}
        <time dateTime={comment.createdAt} className="text-xs text-gray-400 mt-1">
          {fromNow(comment.createdAt)}
        </time>
      </div>
    </div>
  );
}
