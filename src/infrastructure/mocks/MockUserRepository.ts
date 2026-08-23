import type { IUserRepository } from "../../core/interfaces/IUserRepository";
import type { User, Role } from "../../core/entities";

const MOCK_USERS: User[] = [
  { id: "u1", email: "demo@cyberscore.pyme", name: "Usuario Demo", role: "admin", mfaEnabled: false },
  { id: "u2", email: "ana.torres@empresa.com", name: "Ana Torres", role: "admin", mfaEnabled: true },
  { id: "u3", email: "carlos.ruiz@empresa.com", name: "Carlos Ruiz", role: "security-analyst", mfaEnabled: true },
  { id: "u4", email: "sofia.mesa@empresa.com", name: "Sofía Mesa", role: "viewer", mfaEnabled: false },
];

export class MockUserRepository implements IUserRepository {
  async getUsers(_companyId: string): Promise<User[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return MOCK_USERS;
  }

  async updateRole(userId: string, role: Role): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const user = MOCK_USERS.find((u) => u.id === userId);
    if (user) user.role = role;
  }

  async toggleMfa(userId: string, enabled: boolean): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const user = MOCK_USERS.find((u) => u.id === userId);
    if (user) user.mfaEnabled = enabled;
  }
}