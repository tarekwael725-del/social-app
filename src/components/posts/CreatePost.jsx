import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createPost } from "../../api/posts.api";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { getErrorMessage } from "../../lib/errors";
import { queryKeys } from "../../lib/queryKeys";
import UserAvatar from "../common/UserAvatar";
import PostFormModal from "./PostFormModal";

export default function CreatePost() {
  const queryClient = useQueryClient();
  const { data: currentUser } = useCurrentUser();
  const [isOpen, setIsOpen] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.posts.all });
      setIsOpen(false);
      toast.success("Post published");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <div className="w-full max-w-md mx-auto mb-4 p-4 bg-white rounded-2xl border border-gray-200">
      <div className="flex gap-3 items-center">
        <UserAvatar user={currentUser} />
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-full px-4 py-3 rounded-full bg-gray-100 hover:bg-gray-200 text-left text-gray-500 transition"
        >
          What's on your mind{currentUser?.name ? `, ${currentUser.name.split(" ")[0]}` : ""}?
        </button>
      </div>

      <PostFormModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Create post"
        submitLabel="Post"
        isPending={isPending}
        onSubmit={mutate}
      />
    </div>
  );
}
