import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { signIn } from "../api/auth.api";
import PasswordField from "../components/common/PasswordField";
import SubmitButton from "../components/common/SubmitButton";
import TextField from "../components/common/TextField";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../lib/errors";
import { loginSchema } from "../lib/validation";
import AuthCard from "../components/layout/AuthCard";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname ?? "/home";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: signIn,
    onSuccess: ({ data }) => {
      login({ token: data.data.token, userId: data.data.user._id });
      toast.success(data.message || "Welcome back!");
      navigate(redirectTo, { replace: true });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <AuthCard
      subtitle="Log in to see posts from your friends."
      footerText="Don't have an account?"
      footerLinkText="Sign up"
      footerLinkTo="/register"
    >
      <form onSubmit={handleSubmit((values) => mutate(values))} noValidate className="flex flex-col gap-3">
        <TextField label="Email" type="email" autoComplete="email" error={errors.email} {...register("email")} />
        <PasswordField label="Password" error={errors.password} {...register("password")} />
        <SubmitButton isLoading={isPending} className="mt-2">
          Log in
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
