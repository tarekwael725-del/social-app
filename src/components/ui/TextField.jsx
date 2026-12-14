import { useId } from "react";
import { cn } from "../../lib/cn";
import FieldError from "./FieldError";

export const inputClassName =
  "block w-full min-w-0 h-11 rounded-xl border border-border bg-background px-3.5 text-sm text-foreground " +
  "placeholder:text-muted outline-none transition " +
  "hover:border-border-secondary focus:border-accent focus:ring-4 focus:ring-accent/15 " +
  "aria-invalid:border-danger aria-invalid:focus:ring-danger/15";

/**
 * Labelled input. In React 19 `ref` is a normal prop, so react-hook-form's
 * register() can attach to the <input> directly — no forwardRef needed.
 */
export default function TextField({ ref, label, error, icon: Icon, endAdornment, className, ...props }) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
        )}
        <input
          ref={ref}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(inputClassName, Icon && "pl-10", endAdornment && "pr-11")}
          {...props}
        />
        {endAdornment && <div className="absolute inset-y-0 right-1.5 flex items-center">{endAdornment}</div>}
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
}
