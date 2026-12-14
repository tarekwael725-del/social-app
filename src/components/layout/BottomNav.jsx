import { NavLink } from "react-router-dom";
import { Plus } from "lucide-react";
import { useComposer } from "../../hooks/useComposer";
import { cn } from "../../lib/cn";
import { NAV_ITEMS } from "./navItems";

/** Tab bar fixed to the bottom on phones and tablets (hidden on lg screens). */
export default function BottomNav() {
  const { openComposer } = useComposer();
  const [home, ...rest] = NAV_ITEMS;

  const tab = (item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end
      aria-label={item.label}
      className={({ isActive }) =>
        cn("grid h-full place-items-center transition", isActive ? "text-accent" : "text-muted hover:text-foreground")
      }
    >
      {({ isActive }) => <item.icon className="size-6" strokeWidth={isActive ? 2.4 : 2} />}
    </NavLink>
  );

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-4 items-center">
        {tab(home)}
        <button
          type="button"
          onClick={openComposer}
          aria-label="New post"
          className="mx-auto grid size-11 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-brand-from/30 transition active:scale-95"
        >
          <Plus className="size-6" />
        </button>
        {rest.map(tab)}
      </div>
    </nav>
  );
}
