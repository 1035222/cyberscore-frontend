import type { User } from "../entities";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResult {
  user: User;
  requiresMfa: boolean;
  mfaChallengeToken?: string;
}

export interface IAuthService {
  login(credentials: LoginCredentials): Promise<LoginResult>;
  verifyMfa(challengeToken: string, code: string): Promise<User>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User | null>;
}
