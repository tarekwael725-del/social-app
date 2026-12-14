import { Link } from "react-router-dom";
import { Repeat2 } from "lucide-react";
import SafeImage from "../ui/SafeImage";
import SharedPostPreview from "./SharedPostPreview";

/** Text + image of a post, or the embedded original when the post is a share. */
export default function PostContent({ post, linkImage = true, large = false }) {
  const textClass = large ? "text-base" : "text-[15px]";
  const image = post.image && (
    <SafeImage
      src={post.image}
      alt="Post"
      loading="lazy"
      className="max-h-[560px] w-full rounded-xl border border-border object-cover transition hover:brightness-95"
    />
  );

  return (
    <>
      {post.isShare && (
        <p className="flex items-center gap-1.5 px-4 pt-3 text-xs font-medium text-muted">
          <Repeat2 className="size-3.5" /> Shared a post
        </p>
      )}

      {post.body && (
        <p dir="auto" className={`whitespace-pre-line break-words px-4 pt-3 leading-relaxed ${textClass}`}>
          {post.body}
        </p>
      )}

      {image &&
        (linkImage ? (
          <Link to={`/posts/${post._id}`} className="mt-3 block px-4">
            {image}
          </Link>
        ) : (
          <div className="mt-3 px-4">{image}</div>
        ))}

      {post.isShare && <SharedPostPreview post={post.sharedPost} />}
    </>
  );
}
