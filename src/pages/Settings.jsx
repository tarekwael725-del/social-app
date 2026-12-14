import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Check, KeyRound, Monitor, Moon, Palette, Sun } from "lucide-react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { changePassword } from "../api/auth.api";
import PageContainer from "../components/layout/PageContainer";
import PageTitle from "../components/layout/PageTitle";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import PasswordField from "../components/ui/PasswordField";
import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import { cn } from "../lib/cn";
import { getErrorMessage } from "../lib/errors";
import { changePasswordSchema } from "../lib/validation";

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
        <Icon className="size-5" />
      </div>
      <div>
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted">{description}</p>
      </div>
    </div>
  );
}

function AppearanceSection() {
  const { theme, setTheme } = useTheme();

  return (
    <Card as="section" className="p-5 sm:p-6">
      <SectionHeader icon={Palette} title="Appearance" description="Choose how Social App looks to you." />
      <div role="radiogroup" aria-label="Theme" className="grid grid-cols-3 gap-2 sm:gap-3">
        {THEME_OPTIONS.map(({ value, label, icon: Icon }) => {
          const selected = theme === value;
          return (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setTheme(value)}
              className={cn(
                "relative flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-medium transition",
                selected
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border text-muted hover:border-border-secondary hover:text-foreground"
              )}
            >
              {selected && <Check className="absolute right-2 top-2 size-4" />}
              <Icon className="size-6" />
              {label}
            </button>
          );
        })}
      </div>
    </Card>
  );
}

function PasswordSection() {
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
    <Card as="section" className="p-5 sm:p-6">
      <SectionHeader
        icon={KeyRound}
        title="Change password"
        description="Use 8+ characters with uppercase, lowercase, a number and a symbol."
      />
      <form onSubmit={handleSubmit((values) => mutate(values))} noValidate className="space-y-4">
        <PasswordField label="Current password" error={errors.password} {...register("password")} />
        <PasswordField
          label="New password"
          autoComplete="new-password"
          error={errors.newPassword}
          {...register("newPassword")}
        />
        <div className="flex justify-end">
          <Button type="submit" isLoading={isPending}>
            Update password
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default function Settings() {
  return (
    <PageContainer>
      <PageTitle title="Settings" description="Manage your appearance and account security" />
      <h1 className="mb-4 text-xl font-bold lg:hidden">Settings</h1>
      <div className="space-y-4">
        <AppearanceSection />
        <PasswordSection />
      </div>
    </PageContainer>
  );
}
