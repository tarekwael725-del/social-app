import { Modal } from "@heroui/react";
import PostCard from "../posts/PostCard";

export default function PostDialog({ post, onClose }) {
  return (
    <Modal isOpen={Boolean(post)} onOpenChange={(open) => !open && onClose()}>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog aria-label="Post" className="bg-transparent p-0 shadow-none sm:max-w-xl">
            {post && <PostCard post={post} />}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
