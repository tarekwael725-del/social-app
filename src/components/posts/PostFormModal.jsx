import { useEffect, useId } from "react";
import { Modal } from "@heroui/react";
import { AnimatePresence, motion } from "motion/react";
import { ImagePlus, X } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useObjectUrl } from "../../hooks/useObjectUrl";
import Button from "../ui/Button";
import UserAvatar from "../ui/UserAvatar";

const MAX_LENGTH = 5000;

/** Shared modal for creating and editing a post. */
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
  const fileInputId = useId();
  const { data: user } = useCurrentUser();
  const { register, handleSubmit, reset, setValue, control } = useForm({
    defaultValues: { body: defaultBody, image: null },
  });

  const body = useWatch({ control, name: "body" }) ?? "";
  const newImage = useWatch({ control, name: "image" })?.[0] ?? null;
  const preview = useObjectUrl(newImage) ?? currentImage;
  const canSubmit = body.trim().length > 0 || Boolean(newImage) || Boolean(currentImage);

  useEffect(() => {
    if (isOpen) reset({ body: defaultBody, image: null });
  }, [isOpen, defaultBody, reset]);

  function submit(values) {
    const text = values.body.trim();
    if (!canSubmit) return;

    const formData = new FormData();
    if (text || defaultBody) formData.append("body", text);
    if (newImage) formData.append("image", newImage);
    onSubmit(formData);
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-lg">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading className="text-lg font-semibold">{title}</Modal.Heading>
            </Modal.Header>

            <form onSubmit={handleSubmit(submit)}>
              <Modal.Body>
                <div className="flex gap-3 text-foreground">
                  <UserAvatar user={user} size="md" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold">{user?.name}</p>
                    <label htmlFor={`${fileInputId}-body`} className="sr-only">
                      Post text
                    </label>
                    <textarea
                      id={`${fileInputId}-body`}
                      {...register("body")}
                      dir="auto"
                      rows={4}
                      maxLength={MAX_LENGTH}
                      autoFocus
                      placeholder="What's on your mind?"
                      className="mt-1 w-full resize-none bg-transparent text-[15px] leading-relaxed text-foreground outline-none placeholder:text-muted"
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {preview && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      className="relative mt-3 overflow-hidden rounded-xl border border-border"
                    >
                      <img src={preview} alt="Selected" className="max-h-72 w-full object-cover" />
                      {newImage && (
                        <button
                          type="button"
                          onClick={() => setValue("image", null)}
                          aria-label="Remove selected image"
                          className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
                        >
                          <X className="size-4" />
                        </button>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </Modal.Body>

              <Modal.Footer className="flex items-center gap-2 border-t border-border pt-3">
                <label
                  htmlFor={fileInputId}
                  className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-medium text-accent transition hover:bg-accent-soft"
                >
                  <ImagePlus className="size-5" />
                  {preview ? "Change photo" : "Add photo"}
                </label>
                <input id={fileInputId} {...register("image")} type="file" accept="image/*" hidden />

                <span className="ml-auto mr-1 text-xs tabular-nums text-muted">
                  {body.length > MAX_LENGTH * 0.8 && `${body.length}/${MAX_LENGTH}`}
                </span>
                <Button type="submit" variant="gradient" isLoading={isPending} disabled={!canSubmit}>
                  {submitLabel}
                </Button>
              </Modal.Footer>
            </form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
