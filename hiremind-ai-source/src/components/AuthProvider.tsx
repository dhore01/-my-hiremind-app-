"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import type { SessionUser } from "@/services/authService";

interface AuthContextValue {
  user: SessionUser | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  signup: (email: string, password: string, name?: string) => Promise<string | null>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const refresh = useCallback(async () => {
    try {
      const { getSession } = await import("@/services/authService");
      const session = await getSession();
      setUser(session);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(
    async (email: string, password: string): Promise<string | null> => {
      try {
        const { login: serverLogin } = await import("@/services/authService");
        const result = await serverLogin(email, password);
        if (result.error) return result.error;
        setUser(result.user);
        router.push("/dashboard");
        return null;
      } catch {
        return "An unexpected error occurred.";
      }
    },
    [router]
  );

  const signup = useCallback(
    async (email: string, password: string, name?: string): Promise<string | null> => {
      try {
        const { signup: serverSignup } = await import("@/services/authService");
        const result = await serverSignup(email, password, name);
        if (result.error) return result.error;
        setUser(result.user);
        router.push("/dashboard");
        return null;
      } catch {
        return "An unexpected error occurred.";
      }
    },
    [router]
  );

  const logoutFn = useCallback(async () => {
    const { logout: serverLogout } = await import("@/services/authService");
    await serverLogout();
    setUser(null);
    router.push("/");
  }, [router]);

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, signup, logout: logoutFn, refresh }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}