import type { Role, User } from "../../core/entities";
import type { IHttpClient } from "../../core/interfaces/IHttpClient";
import type { IUserRepository } from "../../core/interfaces/IUserRepository";
import { mapUser } from "./apiMappers";

/**
 * Manages users through the backend admin endpoints.
 */
export class ApiUserRepository implements IUserRepository {
  private readonly http: IHttpClient;

  public constructor(http: IHttpClient) {
    this.http = http;
  }

  /**
   * Loads users from the authenticated company.
   * @returns Users.
   */
  public async getUsers(): Promise<User[]> {
    const users = await this.http.get<Parameters<typeof mapUser>[0][]>("/users");
    return users.map(mapUser);
  }

  /**
   * Updates a user's role.
   * @param userId User id.
   * @param role New role.
   */
  public async updateRole(userId: string, role: Role): Promise<void> {
    await this.http.patch(`/users/${userId}`, { role });
  }

  /**
   * MFA toggling is not mutable in the current backend schema.
   */
  public async toggleMfa(): Promise<void> {
    throw new Error("El backend aún no expone cambios de MFA.");
  }
}
