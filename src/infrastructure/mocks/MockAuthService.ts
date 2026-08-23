import type { IAuthService, LoginCredentials, LoginResult } from "../../core/interfaces/IAuthService";
import type { User } from "../../core/entities";

const DEMO_USER: User = {
  id: "u1",
  email: "demo@cyberscore.pyme",
  name: "Usuario Demo",
  role: "admin",
  mfaEnabled: false,
};

const TOKEN_KEY = "cyberscore_token";

export class MockAuthService implements IAuthService {
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (credentials.email !== DEMO_USER.email || credentials.password !== "demo1234") {
      throw new Error("Credenciales inválidas");
    }

    localStorage.setItem(TOKEN_KEY, "mock-token");
    return { user: DEMO_USER, requiresMfa: false };
  }

  async verifyMfa(_challengeToken: string, _code: string): Promise<User> {
    localStorage.setItem(TOKEN_KEY, "mock-token");
    return DEMO_USER;
  }

  async logout(): Promise<void> {
    localStorage.removeItem(TOKEN_KEY);
  }

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem(TOKEN_KEY);
    return token ? DEMO_USER : null;
  }
}