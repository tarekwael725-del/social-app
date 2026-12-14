import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../api/auth.api";
import PasswordField from "../components/common/PasswordField";
import SubmitButton from "../components/common/SubmitButton";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../lib/errors";
import { changePasswordSchema } from "../lib/validation";

export default function Settings() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { password: "", newPassword: "" },
    resolver: zodResolver(changePasswordSchema),
    mode: "onTouched",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success("Password changed. Please log in again.");
      logout();
      navigate("/login", { replace: true });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <div className="flex justify-center px-4 py-10">
      <div className="w-full max-w-sm bg-white border border-gray-300 px-8 py-8 rounded-md">
        <div className="flex justify-center mb-4">
          <div className="p-0.5 rounded-full bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-2xl">
              <FaLock aria-hidden="true" />
            </div>
          </div>
        </div>

        <h1 className="text-center text-base font-semibold">Change password</h1>
        <p className="text-center text-sm text-gray-500 mt-1 mb-5">
          Use at least 8 characters, including uppercase, lowercase, a number and a special character.
        </p>

        <form onSubmit={handleSubmit((values) => mutate(values))} noValidate className="flex flex-col gap-3">
          <PasswordField label="Current password" error={errors.password} {...register("password")} />
          <PasswordField
            label="New password"
            autoComplete="new-password"
            error={errors.newPassword}
            {...register("newPassword")}
          />
          <SubmitButton isLoading={isPending} className="mt-2">
            Change password
          </SubmitButton>
        </form>
      </div>
    </div>
  );
}
