import { Button, Modal } from "@heroui/react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export default function Editpost({ post, isOpen, onClose }) {
    
  const queryClient = useQueryClient();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      body: post.body ?? "",
      image: "",
    },
  });

  async function puteditpost({ formdata }) {
    return await axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}`,
      formdata,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
        },
      }
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: puteditpost,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["allposts"] });
      queryClient.invalidateQueries({ queryKey: ["getdetails"] });
      onClose();
      toast.success("Successfully edit post");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || error.message);
    },
  });

  function handleEdit(values) {
    const formdata = new FormData();
    formdata.append("body", values.body);
    if (values.image?.[0]) {
      formdata.append("image", values.image[0]);
    }
    mutate({ formdata });
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-[360px] bg-white text-black">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-black">edit your post</Modal.Heading>
            </Modal.Header>
            <form onSubmit={handleSubmit(handleEdit)}>
              <Modal.Body>
                <textarea
                  {...register("body")}
                  rows={5}
                  className="w-full bg-gray-100 text-black p-4 rounded-2xl outline-none resize-none"
                  placeholder="What's on your mind?"
                ></textarea>
                <input
                  {...register("image")}
                  type="file"
                  accept="image/*"
                  className="mt-3 text-sm"
                />
              </Modal.Body>
              <Modal.Footer>
                <Button
                  type="submit"
                  isDisabled={isPending}
                  className="w-full bg-[#0095f6] text-white"
                >
                  Save changes
                </Button>
              </Modal.Footer>
            </form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}