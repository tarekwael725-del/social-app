import { forwardRef, useId } from "react";
import FieldError from "./FieldError";

export const inputClassName =
  "w-full px-3 py-2.5 rounded-md bg-gray-50 border border-gray-300 text-sm text-black outline-none placeholder:text-gray-500 focus:border-gray-500 transition aria-invalid:border-red-400";

const TextField = forwardRef(function TextField({ label, error, endAdornment, ...props }, ref) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={id}
          placeholder={label}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${inputClassName} ${endAdornment ? "pr-10" : ""}`}
          {...props}
        />
        {endAdornment && (
          <div className="absolute inset-y-0 right-3 flex items-center">{endAdornment}</div>
        )}
      </div>
      <FieldError id={errorId} error={error} />
    </div>
  );
});

export default TextField;
