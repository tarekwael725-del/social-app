import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updatePost } from "../../api/posts.api";
import { getErrorMessage } from "../../lib/errors";
import { queryKeys } from "../../lib/queryKeys";
import PostFormModal from "./PostFormModal";

export default function EditPostModal({ post, isOpen, onClose }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: (formData) => updatePost({ postId: post._id, formData }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
      onClose();
      toast.success("Post updated");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <PostFormModal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit post"
      submitLabel="Save changes"
      defaultBody={post.body ?? ""}
      currentImage={post.image ?? null}
      isPending={isPending}
      onSubmit={mutate}
    />
  );
}
