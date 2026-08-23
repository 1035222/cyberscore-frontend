import type { User, Role } from "../entities";

export interface IUserRepository {
  getUsers(companyId: string): Promise<User[]>;
  updateRole(userId: string, role: Role): Promise<void>;
  toggleMfa(userId: string, enabled: boolean): Promise<void>;
}