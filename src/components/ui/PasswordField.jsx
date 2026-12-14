import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import TextField from "./TextField";

export default function PasswordField({ ref, ...props }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <TextField
      ref={ref}
      type={visible ? "text" : "password"}
      autoComplete="current-password"
      icon={LockKeyhole}
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="grid size-8 place-items-center rounded-lg text-muted transition hover:bg-default hover:text-foreground"
        >
          <Icon className="size-4" />
        </button>
      }
      {...props}
    />
  );
}
