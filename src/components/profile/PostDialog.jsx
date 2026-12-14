import { useEffect } from "react";
import { IoCloseSharp } from "react-icons/io5";
import PostCard from "../posts/PostCard";

export default function PostDialog({ post, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Post"
      className="fixed inset-0 z-50 bg-black/60 flex justify-center items-start overflow-y-auto px-4 py-10"
      onClick={onClose}
    >
      <div className="w-full max-w-md" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="text-white text-3xl mb-2 ml-auto block"
        >
          <IoCloseSharp />
        </button>
        <PostCard post={post} />
      </div>
    </div>
  );
}
