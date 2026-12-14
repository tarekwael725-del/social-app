import { Link } from "react-router-dom";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";
import UserAvatar from "../ui/UserAvatar";
import UserMenu from "./UserMenu";

/** Top bar on phones and tablets (hidden on lg screens). */
export default function MobileHeader() {
  const { data: user } = useCurrentUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
        <Link to="/home" aria-label="Go to home">
          <Logo className="[&_img]:size-8" />
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <UserMenu triggerClassName="rounded-full cursor-pointer outline-none">
            <UserAvatar user={user} ring />
          </UserMenu>
        </div>
      </div>
    </header>
  );
}
