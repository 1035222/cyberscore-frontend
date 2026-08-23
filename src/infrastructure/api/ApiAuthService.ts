import type { IAuthService, LoginCredentials, LoginResult } from "../../core/interfaces/IAuthService";
import type { IHttpClient } from "../../core/interfaces/IHttpClient";
import type { User } from "../../core/entities";
import { clearSession, getStoredUser, saveToken, saveUser } from "./sessionStorage";
import { mapUser } from "./apiMappers";

interface LoginResponse {
  token: string;
  requiresMfa: boolean;
  user: Parameters<typeof mapUser>[0];
}

/**
 * Authenticates against the CyberScore backend and persists the JWT for API calls.
 */
export class ApiAuthService implements IAuthService {
  private readonly http: IHttpClient;

  public constructor(http: IHttpClient) {
    this.http = http;
  }

  /**
   * Logs in with email and password.
   * @param credentials Login credentials.
   * @returns Authenticated user and MFA state.
   */
  public async login(credentials: LoginCredentials): Promise<LoginResult> {
    const response = await this.http.post<LoginResponse>("/auth/login", credentials);
    const user = mapUser(response.user);
    saveToken(response.token);
    saveUser(user);
    return { user, requiresMfa: response.requiresMfa };
  }

  /**
   * Completes the simplified backend MFA flow using the login endpoint.
   * @param challengeToken Email stored as challenge token.
   * @param code MFA code.
   * @returns Authenticated user.
   */
  public async verifyMfa(challengeToken: string, code: string): Promise<User> {
    const response = await this.http.post<LoginResponse>("/auth/login", { email: challengeToken, password: "", mfaCode: code });
    const user = mapUser(response.user);
    saveToken(response.token);
    saveUser(user);
    return user;
  }

  /**
   * Clears local session state.
   */
  public async logout(): Promise<void> {
    clearSession();
  }

  /**
   * Returns the last authenticated user stored locally.
   * @returns Stored user or null.
   */
  public async getCurrentUser(): Promise<User | null> {
    return getStoredUser();
  }
}
