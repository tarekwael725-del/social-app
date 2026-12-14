import { useId } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, SendHorizontal, X } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { createComment } from "../../api/comments.api";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useObjectUrl } from "../../hooks/useObjectUrl";
import { getErrorMessage } from "../../lib/errors";
import { queryKeys } from "../../lib/queryKeys";
import Spinner from "../ui/Spinner";
import UserAvatar from "../ui/UserAvatar";

export default function CommentForm({ postId }) {
  const queryClient = useQueryClient();
  const fileInputId = useId();
  const { data: user } = useCurrentUser();
  const { register, handleSubmit, reset, setValue, control } = useForm({
    defaultValues: { content: "", image: null },
  });

  const content = useWatch({ control, name: "content" }) ?? "";
  const image = useWatch({ control, name: "image" })?.[0] ?? null;
  const preview = useObjectUrl(image);
  const canSubmit = content.trim().length > 0 || Boolean(image);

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
    const text = values.content.trim();
    if (!text && !image) return;

    const formData = new FormData();
    if (text) formData.append("content", text);
    if (image) formData.append("image", image);
    mutate({ postId, formData });
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex items-start gap-2.5 p-3 sm:p-4">
      <UserAvatar user={user} size="sm" />
      <div className="min-w-0 flex-1 rounded-2xl border border-border bg-background transition focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
        {preview && (
          <div className="relative m-2 mb-0 inline-block">
            <img src={preview} alt="Selected" className="size-20 rounded-lg object-cover" />
            <button
              type="button"
              onClick={() => setValue("image", null)}
              aria-label="Remove selected image"
              className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-foreground text-background shadow"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}
        <div className="flex items-center gap-1 pl-3.5 pr-1.5">
          <input
            {...register("content")}
            type="text"
            dir="auto"
            placeholder="Write a comment..."
            aria-label="Write a comment"
            maxLength={1000}
            className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <label
            htmlFor={fileInputId}
            aria-label="Attach an image"
            className="grid size-8 cursor-pointer place-items-center rounded-full text-muted transition hover:bg-default hover:text-foreground"
          >
            <ImagePlus className="size-[18px]" />
          </label>
          <input {...register("image")} id={fileInputId} type="file" accept="image/*" hidden />
          <button
            type="submit"
            disabled={isPending || !canSubmit}
            aria-label="Post comment"
            className="grid size-8 place-items-center rounded-full bg-accent text-accent-foreground transition hover:bg-accent-hover disabled:bg-default disabled:text-muted"
          >
            {isPending ? <Spinner /> : <SendHorizontal className="size-4" />}
          </button>
        </div>
      </div>
    </form>
  );
}
