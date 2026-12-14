import { fromNow } from "../../lib/dayjs";
import { cn } from "../../lib/cn";
import SafeImage from "../ui/SafeImage";
import UserAvatar from "../ui/UserAvatar";

export default function CommentItem({ comment, compact = false }) {
  const author = comment.commentCreator;

  return (
    <div className={cn("flex items-start gap-2.5", compact ? "px-3 py-2" : "px-4 py-3")}>
      <UserAvatar user={author} size={compact ? "xs" : "sm"} />
      <div className="min-w-0 flex-1">
        <div className={cn("inline-block max-w-full rounded-2xl rounded-tl-md", !compact && "bg-default px-3.5 py-2")}>
          <p className="text-[13px] font-semibold leading-tight">{author?.name}</p>
          {comment.content && (
            <p dir="auto" className="mt-0.5 whitespace-pre-line break-words text-sm leading-snug">
              {comment.content}
            </p>
          )}
        </div>
        {comment.image && (
          <SafeImage
            src={comment.image}
            alt="Comment attachment"
            loading="lazy"
            className="mt-2 max-h-48 rounded-xl border border-border object-cover"
          />
        )}
        <time dateTime={comment.createdAt} className={cn("block text-xs text-muted", compact ? "mt-0.5" : "mt-1 pl-3.5")}>
          {fromNow(comment.createdAt)}
        </time>
      </div>
    </div>
  );
}
