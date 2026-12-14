import toast from "react-hot-toast";

export async function shareLink({ title, path }) {
  const url = `${window.location.origin}${path}`;

  if (navigator.share) {
    try {
      await navigator.share({ title, url });
    } catch {
      // The user closed the share sheet; nothing to do.
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(url);
    toast.success("Link copied to clipboard");
  } catch {
    toast.error("Could not copy the link");
  }
}
