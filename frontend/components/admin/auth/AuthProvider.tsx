"use client";

import { createContext, useCallback, useContext, useMemo } from "react";

import { authApi, type AuthUser } from "@/services/api/auth";

type AuthContextValue = {
  user: AuthUser;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({
  user,
  children,
}: {
  user: AuthUser;
  children: React.ReactNode;
}) => {
  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      window.location.href = "/admin/login";
    }
  }, []);

  const value = useMemo(() => ({ user, logout }), [user, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth phải nằm trong AuthProvider");
  }

  return context;
};
