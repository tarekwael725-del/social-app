import { useId } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import toast from "react-hot-toast";
import { FaCameraRetro, FaTimes } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { createComment } from "../../api/comments.api";
import { useObjectUrl } from "../../hooks/useObjectUrl";
import { getErrorMessage } from "../../lib/errors";
import { queryKeys } from "../../lib/queryKeys";
import Spinner from "../common/Spinner";

export default function CommentForm({ postId }) {
  const queryClient = useQueryClient();
  const fileInputId = useId();
  const { register, handleSubmit, reset, setValue, control } = useForm({
    defaultValues: { content: "", image: null },
  });

  const image = useWatch({ control, name: "image" })?.[0] ?? null;
  const preview = useObjectUrl(image);

  const { mutate, isPending } = useMutation({
    mutationFn: createComment,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: queryKeys.comments(postId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  function submit(values) {
    const content = values.content.trim();
    if (!content && !image) return;

    const formData = new FormData();
    if (content) formData.append("content", content);
    if (image) formData.append("image", image);
    mutate({ postId, formData });
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="px-3 py-2">
      {preview && (
        <div className="relative inline-block mb-2">
          <img src={preview} alt="Selected" className="w-20 h-20 rounded-lg object-cover" />
          <button
            type="button"
            onClick={() => setValue("image", null)}
            aria-label="Remove selected image"
            className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center rounded-full bg-black/70 text-white text-xs"
          >
            <FaTimes />
          </button>
        </div>
      )}

      <div className="flex items-center gap-3">
        <label
          htmlFor={fileInputId}
          aria-label="Attach an image"
          className="cursor-pointer text-xl text-gray-500 hover:text-black transition"
        >
          <FaCameraRetro />
        </label>
        <input {...register("image")} id={fileInputId} type="file" accept="image/*" hidden />

        <input
          {...register("content")}
          type="text"
          placeholder="Add a comment..."
          aria-label="Write a comment"
          maxLength={1000}
          className="flex-1 text-sm outline-none bg-transparent placeholder-gray-400"
        />

        <button
          type="submit"
          disabled={isPending}
          aria-label="Post comment"
          className="text-[#0095f6] disabled:opacity-40 hover:text-[#1877f2] transition text-xl"
        >
          {isPending ? <Spinner /> : <IoSend />}
        </button>
      </div>
    </form>
  );
}
