import { CircleAlert } from "lucide-react";

export default function FieldError({ id, error }) {
  if (!error?.message) return null;

  return (
    <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-danger">
      <CircleAlert aria-hidden="true" className="size-3.5 shrink-0 mt-px" />
      {error.message}
    </p>
  );
}
