import { useId } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { AtSign, Mail, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { signUp } from "../api/auth.api";
import AuthHeading from "../components/layout/AuthHeading";
import Button from "../components/ui/Button";
import FieldError from "../components/ui/FieldError";
import PasswordField from "../components/ui/PasswordField";
import TextField, { inputClassName } from "../components/ui/TextField";
import { cn } from "../lib/cn";
import { getErrorMessage } from "../lib/errors";
import { registerSchema } from "../lib/validation";

const today = new Date().toISOString().split("T")[0];

export default function Register() {
  const navigate = useNavigate();
  const dobId = useId();
  const genderId = useId();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(registerSchema),
    mode: "onTouched",
  });

  const { mutate, isPending } = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      toast.success("Account created! Please log in.");
      navigate("/login", { replace: true });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <>
      <AuthHeading title="Create your account" subtitle="It only takes a minute." />

      <form onSubmit={handleSubmit((values) => mutate(values))} noValidate className="space-y-4">
        <TextField
          label="Full name"
          icon={UserRound}
          autoComplete="name"
          placeholder="Your name"
          error={errors.name}
          {...register("name")}
        />
        <TextField
          label="Username"
          icon={AtSign}
          autoComplete="username"
          placeholder="your_username"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          error={errors.username}
          {...register("username")}
        />
        <TextField
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email}
          {...register("email")}
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="min-w-0">
            <label htmlFor={dobId} className="mb-1.5 block text-sm font-medium">
              Date of birth
            </label>
            <input
              id={dobId}
              type="date"
              max={today}
              aria-invalid={Boolean(errors.dateOfBirth)}
              // iOS Safari gives date inputs a native width and centered text; reset both.
              className={cn(inputClassName, "appearance-none [&::-webkit-date-and-time-value]:text-left")}
              {...register("dateOfBirth")}
            />
            <FieldError error={errors.dateOfBirth} />
          </div>
          <div className="min-w-0">
            <label htmlFor={genderId} className="mb-1.5 block text-sm font-medium">
              Gender
            </label>
            <select
              id={genderId}
              aria-invalid={Boolean(errors.gender)}
              className={cn(inputClassName, "cursor-pointer")}
              {...register("gender")}
            >
              <option value="" disabled>
                Select
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <FieldError error={errors.gender} />
          </div>
        </div>

        <PasswordField
          label="Password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          error={errors.password}
          {...register("password")}
        />
        <PasswordField
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Repeat your password"
          error={errors.rePassword}
          {...register("rePassword")}
        />

        <Button type="submit" variant="gradient" size="lg" isLoading={isPending} className="w-full">
          Create account
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-accent hover:underline">
          Log in
        </Link>
      </p>
    </>
  );
}
