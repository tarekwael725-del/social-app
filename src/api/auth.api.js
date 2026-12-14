import { api } from "./client";

export const signIn = (credentials) => api.post("/users/signin", credentials);

export const signUp = (values) => api.post("/users/signup", values);

export const changePassword = (values) =>
  api.patch("/users/change-password", values, { skipSessionExpiry: true });
