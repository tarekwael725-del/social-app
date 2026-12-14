import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deletePost, toggleBookmark, toggleLike } from "../api/posts.api";
import { getErrorMessage } from "../lib/errors";
import { queryKeys } from "../lib/queryKeys";

function usePostMutation(mutationFn, successMessage) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
      if (successMessage) toast.success(successMessage);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export const useToggleLike = () => usePostMutation(toggleLike);

export const useToggleBookmark = () => usePostMutation(toggleBookmark);

export const useDeletePost = () => usePostMutation(deletePost, "Post deleted");
