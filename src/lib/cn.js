import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Joins class names and resolves Tailwind conflicts.
 *   cn("px-2 py-1", isActive && "bg-accent", "px-4")  ->  "py-1 bg-accent px-4"
 * clsx drops falsy values; twMerge keeps only the last of conflicting utilities.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
