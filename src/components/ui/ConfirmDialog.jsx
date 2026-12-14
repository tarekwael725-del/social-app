import { Modal } from "@heroui/react";
import { TriangleAlert } from "lucide-react";
import Button from "./Button";

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  isPending = false,
}) {
  return (
    <Modal isOpen={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-sm">
            <Modal.Body className="flex flex-col items-center pt-6 text-center">
              <div className="mb-3 grid size-12 place-items-center rounded-full bg-danger-soft text-danger">
                <TriangleAlert className="size-6" />
              </div>
              <Modal.Heading className="text-lg font-semibold">{title}</Modal.Heading>
              {description && <p className="mt-1 text-sm text-muted">{description}</p>}
            </Modal.Body>
            <Modal.Footer className="grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={onClose} disabled={isPending}>
                Cancel
              </Button>
              <Button variant="danger" onClick={onConfirm} isLoading={isPending}>
                {confirmLabel}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
