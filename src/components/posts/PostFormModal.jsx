import { useEffect } from "react";
import { Modal } from "@heroui/react";
import { useForm, useWatch } from "react-hook-form";
import { FaImage, FaTimes } from "react-icons/fa";
import { useObjectUrl } from "../../hooks/useObjectUrl";
import SubmitButton from "../common/SubmitButton";

// Shared modal used to create and to edit a post.
export default function PostFormModal({
  isOpen,
  onClose,
  title,
  submitLabel,
  defaultBody = "",
  currentImage = null,
  isPending,
  onSubmit,
}) {
  const { register, handleSubmit, reset, setValue, control } = useForm({
    defaultValues: { body: defaultBody, image: null },
  });

  const imageFiles = useWatch({ control, name: "image" });
  const newImage = imageFiles?.[0] ?? null;
  const preview = useObjectUrl(newImage) ?? currentImage;

  useEffect(() => {
    if (isOpen) reset({ body: defaultBody, image: null });
  }, [isOpen, defaultBody, reset]);

  function submit(values) {
    const body = values.body.trim();
    if (!body && !newImage && !currentImage) return;

    const formData = new FormData();
    if (body || defaultBody) formData.append("body", body);
    if (newImage) formData.append("image", newImage);
    onSubmit(formData);
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md bg-white text-black">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-black">{title}</Modal.Heading>
            </Modal.Header>

            <form onSubmit={handleSubmit(submit)}>
              <Modal.Body>
                <label htmlFor="post-body" className="sr-only">
                  Post text
                </label>
                <textarea
                  id="post-body"
                  {...register("body")}
                  rows={5}
                  maxLength={5000}
                  className="w-full bg-gray-100 text-black placeholder:text-gray-500 p-4 rounded-2xl outline-none resize-none"
                  placeholder="What's on your mind?"
                />

                {preview && (
                  <div className="relative mt-3">
                    <img src={preview} alt="Selected" className="w-full max-h-64 object-cover rounded-xl" />
                    {newImage && (
                      <button
                        type="button"
                        onClick={() => setValue("image", null)}
                        aria-label="Remove selected image"
                        className="absolute top-2 right-2 w-9 h-9 flex items-center justify-center rounded-full bg-black/60 hover:bg-black/80 text-white transition"
                      >
                        <FaTimes />
                      </button>
                    )}
                  </div>
                )}
              </Modal.Body>

              <Modal.Footer className="flex items-center gap-4">
                <label
                  className="cursor-pointer text-gray-600 hover:text-black transition"
                  aria-label={preview ? "Change image" : "Add image"}
                >
                  <FaImage className="text-3xl" />
                  <input {...register("image")} type="file" accept="image/*" hidden />
                </label>
                <SubmitButton isLoading={isPending} className="flex-1">
                  {submitLabel}
                </SubmitButton>
              </Modal.Footer>
            </form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
