import { useMemo, useState } from "react";
import { FaImage, FaWindowClose } from "react-icons/fa";
import { Avatar, Button, Modal } from "@heroui/react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { HiDotsVertical } from "react-icons/hi";

export default function Createpost() {
  const queryClient = useQueryClient();
  const [Isopen, setisopen] = useState(false);
  const { register, handleSubmit, reset ,watch ,setValue} = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
  });
  const imagefile=watch("image")?.[0]

  const preview =useMemo(()=>{
    return imagefile ? URL.createObjectURL(imagefile):null} ,
    [imagefile]
)

  async function getcreatepost({ formdata }) {
    return await axios.post("https://route-posts.routemisr.com/posts", formdata, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("usertoken")}`,
      },
    });
  }

  const { isPending, mutate } = useMutation({
    mutationFn: getcreatepost,
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: ["allposts"] });
      setisopen(false);
      toast.success('Successfully created post ');
    },
  });

  function handlepost(values) {
    if (!values.body.trim() && !values.image?.[0]) return;

    const formdata = new FormData();
    if (values.body.trim()) {
      formdata.append("body", values.body);
    }
    if (values.image?.[0]) {
      formdata.append("image", values.image[0]);
    }
    mutate({ formdata });
  }

  return (
    <>
      <div className="bg-white text-black w-full max-w-md mx-auto mb-4 p-4 rounded-2xl border border-gray-200">
        <div className="flex gap-3 items-center">
          <Avatar className="rounded-full">
            <Avatar.Image
              alt="avatar"
              src="https://img.heroui.chat/image/avatar?w=400&h=400&u=3"
            />
            <Avatar.Fallback className="rounded-full">JD</Avatar.Fallback>
          </Avatar>

          <input
            readOnly
            onClick={() => setisopen(true)}
            type="text"
            aria-label="Create your post"
            className="w-full px-4 py-3 rounded-full bg-gray-100 text-black placeholder:text-gray-500 cursor-pointer outline-none"
            placeholder="What's on your mind?"
          />
        </div>
        <Modal isOpen={Isopen} onOpenChange={setisopen}>
          <Modal.Backdrop>
            <Modal.Container>
              <Modal.Dialog className="sm:max-w-md bg-white text-black">
                <Modal.CloseTrigger />
                <Modal.Header>
                  <Modal.Heading className="text-black">
                    Create your post
                  </Modal.Heading>
                </Modal.Header>
                <form onSubmit={handleSubmit(handlepost)}>
                  <Modal.Body>
                    <textarea
                      {...register("body")}
                      rows={5}
                      className="w-full bg-gray-100 text-black placeholder:text-gray-500 p-4 rounded-2xl outline-none resize-none"
                      placeholder="What's on your mind?"
                    ></textarea>
                    {preview ? <div className="relative mt-3">
                      <img src={preview} alt="preview" className="mt-3 w-full max-h-64 object-cover rounded-xl"/>
                      <button type="button" onClick={()=>(setValue("image",null))}  aria-label="Remove image" 
                    className="absolute top-2 right-2 w-12 h-12 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white text-lg transition">
                   <FaWindowClose/> </button>
                    </div>
                    :""}
                  </Modal.Body>

                  <Modal.Footer>
                    <label className="cursor-pointer text-gray-600 hover:text-black transition">
                      <FaImage className="text-3xl me-4" />
                      <input {...register("image")} type="file" accept="image/*" hidden />
                    </label>
                    <Button
                      type="submit"
                      isDisabled={isPending}
                      className="bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold">
                      create Post
                    </Button>
                  </Modal.Footer>
                </form>
              </Modal.Dialog>
            </Modal.Container>
          </Modal.Backdrop>
        </Modal>
      </div>
    </>
  );
}