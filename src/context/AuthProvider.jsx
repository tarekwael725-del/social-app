import { useCallback, useEffect, useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { AuthContext } from "./AuthContext";
import {
  SESSION_EXPIRED_EVENT,
  clearSession,
  getToken,
  getUserId,
  saveSession,
} from "../lib/session";

export default function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [session, setSession] = useState(() => ({
    token: getToken(),
    userId: getUserId(),
  }));

  const login = useCallback(({ token, userId }) => {
    saveSession({ token, userId });
    setSession({ token, userId });
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setSession({ token: null, userId: null });
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    function handleExpired() {
      logout();
      toast.error("Your session has expired. Please log in again.");
    }
    window.addEventListener(SESSION_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleExpired);
  }, [logout]);

  const value = useMemo(
    () => ({
      token: session.token,
      userId: session.userId,
      isAuthenticated: Boolean(session.token),
      login,
      logout,
    }),
    [session, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
