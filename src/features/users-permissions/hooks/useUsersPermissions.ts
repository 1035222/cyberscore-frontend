import { useEffect, useState } from "react";
import type { User, Role } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useUsersPermissions(companyId: string) {
  const { userRepository } = useServices();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    userRepository.getUsers(companyId).then((result) => {
      setUsers(result);
      setIsLoading(false);
    });
  }, [companyId, userRepository]);

  async function changeRole(userId: string, role: Role) {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
    await userRepository.updateRole(userId, role);
  }

  async function toggleMfa(userId: string, enabled: boolean) {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, mfaEnabled: enabled } : u)));
    await userRepository.toggleMfa(userId, enabled);
  }

  const adminsWithoutMfa = users.filter((u) => u.role === "admin" && !u.mfaEnabled).length;
  const mfaAdoptionRate = users.length > 0 ? Math.round((users.filter((u) => u.mfaEnabled).length / users.length) * 100) : 0;

  return { users, isLoading, changeRole, toggleMfa, adminsWithoutMfa, mfaAdoptionRate };
}