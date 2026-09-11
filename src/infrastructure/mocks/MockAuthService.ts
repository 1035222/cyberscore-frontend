import type { IAuthService, LoginCredentials, LoginResult } from "../../core/interfaces/IAuthService";
import type { User } from "../../core/entities";

const MOCK_USERS: User[] = [
  {
    id: "u1",
    email: "demo@cyberscore.pyme",
    name: "Usuario Demo",
    role: "admin",
    mfaEnabled: false,
  },
  {
    id: "u2",
    email: "analyst@cyberscore.pyme",
    name: "Analista de Seguridad",
    role: "security-analyst",
    mfaEnabled: false,
  },
  {
    id: "u3",
    email: "viewer@cyberscore.pyme",
    name: "Usuario Viewer",
    role: "viewer",
    mfaEnabled: false,
  },
];

const MOCK_PASSWORDS: Record<string, string> = {
  "demo@cyberscore.pyme": "demo1234",
  "analyst@cyberscore.pyme": "analyst1234",
  "viewer@cyberscore.pyme": "viewer1234",
};

const TOKEN_KEY = "cyberscore_token";
const USER_ID_KEY = "cyberscore_user_id";

const findUserByEmail = (email: string): User | undefined =>
  MOCK_USERS.find((u) => u.email === email);

export class MockAuthService implements IAuthService {
  async login(credentials: LoginCredentials): Promise<LoginResult> {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const user = findUserByEmail(credentials.email);

    if (!user || MOCK_PASSWORDS[credentials.email] !== credentials.password) {
      throw new Error("Credenciales inválidas");
    }

    localStorage.setItem(TOKEN_KEY, "mock-token");
    localStorage.setItem(USER_ID_KEY, user.id);
    return { user, requiresMfa: false };
  }

  async verifyMfa(_challengeToken: string, _code: string): Promise<User> {
    localStorage.setItem(TOKEN_KEY, "mock-token");
    return findUserByEmail(localStorage.getItem(USER_ID_KEY) || "") ?? MOCK_USERS[0];
  }

  async logout(): Promise<void> {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_ID_KEY);
  }

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const userId = localStorage.getItem(USER_ID_KEY);
    return userId ? MOCK_USERS.find((u) => u.id === userId) ?? null : MOCK_USERS[0];
  }
}