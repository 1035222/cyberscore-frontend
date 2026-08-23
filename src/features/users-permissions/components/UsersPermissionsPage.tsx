import type { Role } from "../../../core/entities";
import { useUsersPermissions } from "../hooks/useUsersPermissions";
import { Card } from "../../../shared/ui/Card";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./UsersPermissionsPage.module.css";

const ROLES: Role[] = ["admin", "security-analyst", "viewer"];
const ROLE_LABELS: Record<Role, string> = {
  admin: "Administrador",
  "security-analyst": "Analista de seguridad",
  viewer: "Solo lectura",
};

export function UsersPermissionsPage() {
  const { users, isLoading, changeRole, toggleMfa, adminsWithoutMfa, mfaAdoptionRate } = useUsersPermissions("demo-company");

  if (isLoading) return <p>Cargando usuarios...</p>;

  return (
    <PageShell>
      <PageHeader
        title="Usuarios y permisos"
        subtitle="Gestioná roles y adopción de MFA en tu equipo"
        breadcrumb="Gestión"
      />

      <div className={styles.statsGrid}>
        <Card>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Adopción de MFA</div>
            <div className={styles.statValue}>{mfaAdoptionRate}%</div>
          </div>
        </Card>
        <Card>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Admins sin MFA</div>
            <div
              className={styles.statValue}
              style={{ color: adminsWithoutMfa > 0 ? "var(--color-danger)" : "var(--color-safe)" }}
            >
              {adminsWithoutMfa}
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <div className={styles.usersList}>
          {users.map((user) => (
            <div key={user.id} className={styles.userCard}>
              <div className={styles.userInfo}>
                <div className={styles.userName}>{user.name}</div>
                <div className={styles.userEmail}>{user.email}</div>
              </div>
              <div className={styles.userActions}>
                <label className={styles.mfaToggle}>
                  <input
                    type="checkbox"
                    className={styles.mfaCheckbox}
                    checked={user.mfaEnabled}
                    onChange={(e) => toggleMfa(user.id, e.target.checked)}
                  />
                  MFA
                </label>
                <select
                  className={styles.roleSelect}
                  value={user.role}
                  onChange={(e) => changeRole(user.id, e.target.value as Role)}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {ROLE_LABELS[r]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
