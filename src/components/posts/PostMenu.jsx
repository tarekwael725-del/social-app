import { Dropdown, Label, Separator } from "@heroui/react";
import { Bookmark, BookmarkCheck, Ellipsis, Pencil, Trash2 } from "lucide-react";

export default function PostMenu({ isOwner, isBookmarked, onEdit, onToggleBookmark, onDelete }) {
  function handleAction(key) {
    if (key === "edit") onEdit();
    if (key === "bookmark") onToggleBookmark();
    if (key === "delete") onDelete();
  }

  return (
    <Dropdown>
      <Dropdown.Trigger
        aria-label="Post options"
        className="grid size-9 place-items-center rounded-full text-muted outline-none transition hover:bg-default hover:text-foreground cursor-pointer"
      >
        <Ellipsis className="size-5" />
      </Dropdown.Trigger>
      <Dropdown.Popover placement="bottom end" className="min-w-48">
        <Dropdown.Menu onAction={handleAction}>
          <Dropdown.Item id="bookmark" textValue={isBookmarked ? "Remove from saved" : "Save post"}>
            {isBookmarked ? <BookmarkCheck className="size-4 text-accent" /> : <Bookmark className="size-4 text-muted" />}
            <Label>{isBookmarked ? "Remove from saved" : "Save post"}</Label>
          </Dropdown.Item>
          {isOwner && (
            <Dropdown.Item id="edit" textValue="Edit post">
              <Pencil className="size-4 text-muted" />
              <Label>Edit post</Label>
            </Dropdown.Item>
          )}
          {isOwner && <Separator />}
          {isOwner && (
            <Dropdown.Item id="delete" textValue="Delete post" variant="danger">
              <Trash2 className="size-4" />
              <Label>Delete post</Label>
            </Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
