import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { signIn } from "../api/auth.api";
import AuthHeading from "../components/layout/AuthHeading";
import Button from "../components/ui/Button";
import PasswordField from "../components/ui/PasswordField";
import TextField from "../components/ui/TextField";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage, isClientError } from "../lib/errors";
import { loginSchema } from "../lib/validation";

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
      toast.success("Welcome back!");
      navigate(redirectTo, { replace: true });
    },
    // Never tell the user which part was wrong: any rejected sign-in gets the same message.
    onError: (error) =>
      toast.error(isClientError(error) ? "Incorrect email or password." : getErrorMessage(error)),
  });

  return (
    <>
      <AuthHeading title="Welcome back" subtitle="Log in to see what your friends are sharing." />

      <form onSubmit={handleSubmit((values) => mutate(values))} noValidate className="space-y-4">
        <TextField
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email}
          {...register("email")}
        />
        <PasswordField label="Password" placeholder="Your password" error={errors.password} {...register("password")} />
        <Button type="submit" variant="gradient" size="lg" isLoading={isPending} className="w-full">
          Log in
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-accent hover:underline">
          Sign up
        </Link>
      </p>
    </>
  );
}
