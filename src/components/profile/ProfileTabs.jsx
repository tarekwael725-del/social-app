import { motion } from "motion/react";
import { cn } from "../../lib/cn";

/** Segmented control with a sliding highlight (motion layoutId). */
export default function ProfileTabs({ tabs, active, onChange }) {
  return (
    <div role="tablist" className="flex rounded-xl bg-default p-1">
      {tabs.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(id)}
            className={cn(
              "relative flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition cursor-pointer",
              isActive ? "text-foreground" : "text-muted hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="profile-tab"
                className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <Icon className="size-4" /> {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
