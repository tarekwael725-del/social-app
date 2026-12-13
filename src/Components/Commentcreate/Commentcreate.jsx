import { IoSend } from "react-icons/io5";
import { FaCameraRetro, FaSpinner } from "react-icons/fa";
import axios from "axios";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export default function Commentcreate({ id }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      content: "",
      image: "",
    },
  });
  

  async function getcreatecomment({ id, formdata }) {
    return await axios.post(
      `https://route-posts.routemisr.com/posts/${id}/comments`,
      formdata,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
        },
      }
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: getcreatecomment,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["getcomments", id] });
      queryClient.invalidateQueries({ queryKey: ["getdetails", id] });
    },
  });

  function handlecreatecomment(values) {
    if (!values.content.trim() && !values.image[0]) return;

    const formdata = new FormData();

    if (values.content.trim()) {
      formdata.append("content", values.content);
    }

    if (values.image[0]) {
      formdata.append("image", values.image[0]);
    }

    mutate({ id, formdata });
  }

  return (
    <form
      onSubmit={handleSubmit(handlecreatecomment)}
      className="flex items-center gap-3 px-3 py-2 text-black"
    >
      <label
        htmlFor="test"
        className="cursor-pointer text-xl text-gray-500 hover:text-black transition"
      >
        <FaCameraRetro />
      </label>
      <input
        {...register("image")}
        id="test"
        type="file"
        accept="image/*"
        hidden
      />

      <input
        {...register("content")}
        type="text"
        placeholder="Add a comment..."
        aria-label="write a comment"
        className="flex-1 text-sm outline-none bg-transparent placeholder-gray-400"  />

      <button
        type="submit"
        disabled={isPending}
        className="text-blue-500 disabled:opacity-40 hover:text-blue-700 transition"
      >
        {isPending ? (
          <FaSpinner className="animate-spin text-xl" />
        ) : (
          <IoSend className="text-xl" />
        )}
      </button>
    </form>
  );
}