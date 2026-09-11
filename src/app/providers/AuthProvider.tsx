import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../../core/entities";
import { useServices } from "./ServicesProvider";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { authService } = useServices();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    authService.getCurrentUser().then((u) => {
      if (cancelled) return;
      setUser(u);
      setIsLoading(false);
    });
    return () => { cancelled = true; };
  }, [authService]);

  async function login(email: string, password: string) {
    const result = await authService.login({ email, password });
    setUser(result.user);
  }

  async function logout() {
    await authService.logout();
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, isLoading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
