import { z } from "zod";

const STRONG_PASSWORD = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#?!@$%^&*-]).{8,}$/;
export const STRONG_PASSWORD_MESSAGE =
  "Password must be at least 8 characters and include uppercase, lowercase, a number and a special character";

const strongPassword = z.string().regex(STRONG_PASSWORD, STRONG_PASSWORD_MESSAGE);

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Name must be at least 3 characters")
      .max(15, "Name must be at most 15 characters"),
    username: z
      .string()
      .trim()
      // Phones capitalize the first letter; usernames are always lowercase.
      .toLowerCase()
      .min(3, "Username must be at least 3 characters")
      .max(30, "Username must be at most 30 characters")
      .regex(/^[a-z0-9_]+$/, "Use lowercase letters, numbers and underscores only"),
    email: z.string().trim().email("Please enter a valid email"),
    dateOfBirth: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please enter your date of birth")
      .refine((value) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(value) < today;
      }, "Date of birth must be in the past"),
    gender: z.enum(["male", "female"], "Please select your gender"),
    password: strongPassword,
    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((values) => values.password === values.rePassword, {
    error: "Passwords do not match",
    path: ["rePassword"],
  });

export const changePasswordSchema = z.object({
  password: z.string().min(1, "Current password is required"),
  newPassword: strongPassword,
});
