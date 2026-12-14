import { useMemo, useState } from "react";
import { ComposerContext } from "./ComposerContext";
import CreatePostModal from "../components/posts/CreatePostModal";

/**
 * One "create post" modal for the whole app. Any component can open it with
 * useComposer().openComposer() — the sidebar, the mobile tab bar or the feed.
 */
export default function ComposerProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo(
    () => ({ openComposer: () => setIsOpen(true), closeComposer: () => setIsOpen(false) }),
    []
  );

  return (
    <ComposerContext.Provider value={value}>
      {children}
      <CreatePostModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </ComposerContext.Provider>
  );
}
