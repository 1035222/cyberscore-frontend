import type { User } from "../../core/entities";

const TOKEN_KEY = "cyberscore_token";
const USER_KEY = "cyberscore_user";

/**
 * Stores the backend JWT in browser storage for authenticated requests.
 * @param token JWT issued by the backend.
 */
export function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

/**
 * Reads the current backend JWT.
 * @returns Stored token or null.
 */
export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Stores the authenticated user returned by the backend.
 * @param user User object returned by the backend.
 */
export function saveUser(user: User): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Reads a previously stored user.
 * @returns Parsed user object or null.
 */
export function getStoredUser(): User | null {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as User) : null;
}

/**
 * Clears all local authentication state.
 */
export function clearSession(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}
