import { ImagePlus } from "lucide-react";
import { useComposer } from "../../hooks/useComposer";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import Card from "../ui/Card";
import UserAvatar from "../ui/UserAvatar";

/** The "What's on your mind?" box at the top of the feed. */
export default function ComposerPrompt() {
  const { openComposer } = useComposer();
  const { data: user } = useCurrentUser();
  const firstName = user?.name?.split(" ")[0];

  return (
    <Card className="flex items-center gap-3 p-3 sm:p-4">
      <UserAvatar user={user} size="md" />
      <button
        type="button"
        onClick={openComposer}
        className="h-11 flex-1 rounded-full bg-default px-4 text-left text-sm text-muted transition hover:bg-default-hover cursor-pointer"
      >
        What's on your mind{firstName ? `, ${firstName}` : ""}?
      </button>
      <button
        type="button"
        onClick={openComposer}
        aria-label="Add a photo"
        className="grid size-11 place-items-center rounded-full text-accent transition hover:bg-accent-soft cursor-pointer"
      >
        <ImagePlus className="size-5" />
      </button>
    </Card>
  );
}
