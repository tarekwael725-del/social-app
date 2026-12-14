import { NavLink } from "react-router-dom";
import { Ellipsis, Plus } from "lucide-react";
import { useComposer } from "../../hooks/useComposer";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { cn } from "../../lib/cn";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";
import UserAvatar from "../ui/UserAvatar";
import { NAV_ITEMS } from "./navItems";
import UserMenu from "./UserMenu";

/** Desktop navigation (lg screens and up). */
export default function Sidebar() {
  const { openComposer } = useComposer();
  const { data: user } = useCurrentUser();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-surface/60 px-4 py-6 backdrop-blur-xl lg:flex xl:w-72">
      <NavLink to="/home" className="mb-8 px-3" aria-label="Go to home">
        <Logo />
      </NavLink>

      <nav aria-label="Main" className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              cn(
                "group flex items-center gap-3.5 rounded-xl px-3 py-2.5 text-[15px] font-medium transition",
                isActive ? "bg-accent-soft text-accent" : "text-muted hover:bg-default hover:text-foreground"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className="size-[22px] transition group-hover:scale-110" strokeWidth={isActive ? 2.4 : 2} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <Button variant="gradient" size="lg" className="mt-6 w-full" onClick={openComposer}>
        <Plus className="size-5" /> New post
      </Button>

      <div className="mt-auto flex items-center gap-2">
        <UserMenu
          placement="top start"
          triggerClassName="flex min-w-0 flex-1 items-center gap-3 rounded-xl p-2 text-left transition hover:bg-default cursor-pointer outline-none"
        >
          <UserAvatar user={user} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{user?.name ?? " "}</span>
            <span className="block truncate text-xs text-muted">@{user?.username ?? ""}</span>
          </span>
          <Ellipsis className="size-4 shrink-0 text-muted" />
        </UserMenu>
        <ThemeToggle />
      </div>
    </aside>
  );
}
