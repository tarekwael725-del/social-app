import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createPost } from "../../api/posts.api";
import { getErrorMessage } from "../../lib/errors";
import { queryKeys } from "../../lib/queryKeys";
import PostFormModal from "./PostFormModal";

export default function CreatePostModal({ isOpen, onClose }) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
      onClose();
      toast.success("Your post is live");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <PostFormModal
      isOpen={isOpen}
      onClose={onClose}
      title="Create post"
      submitLabel="Post"
      isPending={isPending}
      onSubmit={mutate}
    />
  );
}
