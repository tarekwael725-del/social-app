import { Button, Dropdown, Header, Label, Separator } from "@heroui/react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaBookmark, FaPen, FaRegBookmark } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

export default function PostMenu({ isOwner, isBookmarked, onEdit, onToggleBookmark, onDelete }) {
  function handleAction(key) {
    if (key === "edit") onEdit();
    if (key === "bookmark") onToggleBookmark();
    if (key === "delete") onDelete();
  }

  return (
    <Dropdown>
      <Button isIconOnly aria-label="Post options" variant="ghost">
        <BsThreeDotsVertical />
      </Button>
      <Dropdown.Popover>
        <Dropdown.Menu onAction={handleAction}>
          <Dropdown.Section>
            <Header>Actions</Header>
            {isOwner && (
              <Dropdown.Item id="edit" textValue="Edit post">
                <div className="flex items-center justify-between gap-4 w-full">
                  <Label>Edit post</Label>
                  <FaPen />
                </div>
              </Dropdown.Item>
            )}
            <Dropdown.Item id="bookmark" textValue={isBookmarked ? "Unsave post" : "Save post"}>
              <div className="flex items-center justify-between gap-4 w-full">
                <Label>{isBookmarked ? "Unsave post" : "Save post"}</Label>
                {isBookmarked ? <FaBookmark /> : <FaRegBookmark />}
              </div>
            </Dropdown.Item>
          </Dropdown.Section>

          {isOwner && (
            <>
              <Separator />
              <Dropdown.Section>
                <Dropdown.Item id="delete" textValue="Delete post" variant="danger">
                  <div className="flex items-center justify-between gap-4 w-full">
                    <Label>Delete post</Label>
                    <MdDelete />
                  </div>
                </Dropdown.Item>
              </Dropdown.Section>
            </>
          )}
        </Dropdown.Menu>
      </Dropdown.Popover>
    </Dropdown>
  );
}
