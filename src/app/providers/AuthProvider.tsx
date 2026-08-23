import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { User } from "../../core/entities";

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem("cyberscore_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw) as User);
      } catch {
        setUser(null);
      }
    }
    setIsLoading(false);
  }, []);

  async function login(email: string, password: string) {
    const response = await fetch("http://localhost:3001/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      throw new Error("Email o contraseña incorrectos");
    }

    const data = await response.json();
    const mappedUser = {
      id: data.user.id,
      email: data.user.email,
      name: data.user.name,
      role: data.user.role,
      mfaEnabled: data.user.mfaEnabled ?? data.user.mfa_enabled ?? false,
    };

    localStorage.setItem("cyberscore_token", data.token);
    localStorage.setItem("cyberscore_user", JSON.stringify(mappedUser));
    setUser(mappedUser);
  }

  async function logout() {
    localStorage.removeItem("cyberscore_token");
    localStorage.removeItem("cyberscore_user");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, isLoading, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
