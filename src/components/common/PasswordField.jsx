import { forwardRef, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import TextField from "./TextField";

const PasswordField = forwardRef(function PasswordField(props, ref) {
  const [visible, setVisible] = useState(false);

  return (
    <TextField
      ref={ref}
      type={visible ? "text" : "password"}
      autoComplete="current-password"
      endAdornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="text-gray-500 hover:text-black transition"
        >
          {visible ? <FaEyeSlash /> : <FaEye />}
        </button>
      }
      {...props}
    />
  );
});

export default PasswordField;
