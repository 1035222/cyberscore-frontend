import type { IHttpClient, RequestOptions } from "../../core/interfaces/IHttpClient";
import { HttpError } from "./HttpError";

export type TokenProvider = () => string | null;

export class FetchHttpClient implements IHttpClient {
  private readonly baseUrl: string;
  private readonly getToken: TokenProvider;
  private readonly timeoutMs: number;

  constructor(
    baseUrl: string,
    getToken: TokenProvider = () => null,
    timeoutMs: number = 10000,
  ) {
    this.baseUrl = baseUrl;
    this.getToken = getToken;
    this.timeoutMs = timeoutMs;
  }

  async get<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("GET", endpoint, undefined, options);
  }

  async post<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>("POST", endpoint, body, options);
  }

  async put<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>("PUT", endpoint, body, options);
  }

  async patch<T>(endpoint: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>("PATCH", endpoint, body, options);
  }

  async delete<T>(endpoint: string, options?: RequestOptions): Promise<T> {
    return this.request<T>("DELETE", endpoint, undefined, options);
  }

  private async request<T>(
    method: string,
    endpoint: string,
    body?: unknown,
    options?: RequestOptions,
  ): Promise<T> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.timeoutMs);

    const token = this.getToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    };

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: options?.signal ?? controller.signal,
      });

      if (!response.ok) {
        let payload: unknown;
        try {
          payload = await response.json();
        } catch {
          payload = undefined;
        }
        throw new HttpError(response.status, `Error ${response.status} en ${endpoint}`, payload);
      }

      if (response.status === 204) {
        return undefined as T;
      }

      return (await response.json()) as T;
    } catch (err) {
      if (err instanceof HttpError) throw err;
      if (err instanceof Error && err.name === "AbortError") {
        throw new HttpError(0, `Timeout al llamar ${endpoint}`);
      }
      throw new HttpError(0, `Error de red al llamar ${endpoint}`);
    } finally {
      clearTimeout(timeout);
    }
  }
}
