import { motion } from "motion/react";
import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonVariants } from "../components/ui/buttonVariants";

export default function NotFound() {
  return (
    <div className="grid min-h-dvh place-items-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex max-w-sm flex-col items-center text-center"
      >
        <div className="mb-6 grid size-16 place-items-center rounded-2xl bg-accent-soft text-accent">
          <Compass className="size-8" />
        </div>
        <p className="text-7xl font-extrabold tracking-tight text-brand-gradient">404</p>
        <h1 className="mt-3 text-xl font-semibold">This page isn't available</h1>
        <p className="mt-2 text-sm text-muted">The link may be broken, or the page may have been removed.</p>
        <Link to="/home" className={buttonVariants({ variant: "gradient", className: "mt-8" })}>
          Back to home
        </Link>
      </motion.div>
    </div>
  );
}
