import { useId } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { signUp } from "../api/auth.api";
import FieldError from "../components/common/FieldError";
import PasswordField from "../components/common/PasswordField";
import SubmitButton from "../components/common/SubmitButton";
import TextField, { inputClassName } from "../components/common/TextField";
import { getErrorMessage } from "../lib/errors";
import { registerSchema } from "../lib/validation";
import AuthCard from "../components/layout/AuthCard";

const today = new Date().toISOString().split("T")[0];

export default function Register() {
  const navigate = useNavigate();
  const genderId = useId();
  const dobId = useId();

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
    onSuccess: ({ data }) => {
      toast.success(data.message || "Account created. Please log in.");
      navigate("/login", { replace: true });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <AuthCard
      subtitle="Sign up to share photos and posts with your friends."
      footerText="Have an account?"
      footerLinkText="Log in"
      footerLinkTo="/login"
    >
      <form onSubmit={handleSubmit((values) => mutate(values))} noValidate className="flex flex-col gap-3">
        <TextField label="Full name" autoComplete="name" error={errors.name} {...register("name")} />
        <TextField label="Username" autoComplete="username" error={errors.username} {...register("username")} />
        <TextField label="Email" type="email" autoComplete="email" error={errors.email} {...register("email")} />

        <div>
          <label htmlFor={dobId} className="block text-xs text-gray-500 mb-1">
            Date of birth
          </label>
          <input
            id={dobId}
            type="date"
            max={today}
            aria-invalid={Boolean(errors.dateOfBirth)}
            className={inputClassName}
            {...register("dateOfBirth")}
          />
          <FieldError error={errors.dateOfBirth} />
        </div>

        <div>
          <label htmlFor={genderId} className="sr-only">
            Gender
          </label>
          <select
            id={genderId}
            aria-invalid={Boolean(errors.gender)}
            className={inputClassName}
            {...register("gender")}
          >
            <option value="" disabled>
              Select your gender
            </option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
          <FieldError error={errors.gender} />
        </div>

        <PasswordField
          label="Password"
          autoComplete="new-password"
          error={errors.password}
          {...register("password")}
        />
        <PasswordField
          label="Confirm password"
          autoComplete="new-password"
          error={errors.rePassword}
          {...register("rePassword")}
        />

        <SubmitButton isLoading={isPending} className="mt-2">
          Sign up
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
