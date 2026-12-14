import { motion } from "motion/react";
import { Heart, ImagePlus, MessageCircle, UsersRound } from "lucide-react";
import { Outlet } from "react-router-dom";
import Logo from "../ui/Logo";
import ThemeToggle from "../ui/ThemeToggle";

const FEATURES = [
  { icon: ImagePlus, text: "Share photos and moments" },
  { icon: Heart, text: "Like and save what you love" },
  { icon: MessageCircle, text: "Join the conversation" },
  { icon: UsersRound, text: "Follow your friends" },
];

/** Split-screen layout for the login and register pages. */
export default function AuthLayout() {
  return (
    <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-brand-gradient p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="absolute -right-24 -top-24 size-96 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -left-20 size-96 rounded-full bg-black/10 blur-3xl" />

        <Logo className="relative [&_img]:ring-2 [&_img]:ring-white/40 [&_span]:bg-none [&_span]:text-white" />

        <div className="relative max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Stay close to the people who matter.
          </h2>
          <ul className="mt-8 space-y-4">
            {FEATURES.map(({ icon: Icon, text }, index) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + index * 0.08 }}
                className="flex items-center gap-3 text-white/90"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-white/15 backdrop-blur">
                  <Icon className="size-[18px]" />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/70">© {new Date().getFullYear()} Social App</p>
      </section>

      <section className="relative flex min-w-0 items-center justify-center px-5 py-12 sm:px-8">
        <ThemeToggle className="absolute right-4 top-4" />
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-sm"
        >
          <Outlet />
        </motion.div>
      </section>
    </div>
  );
}
