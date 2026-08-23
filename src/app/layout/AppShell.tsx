import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../providers/AuthProvider";
import styles from "./AppShell.module.css";

const NAV_SECTIONS = [
  {
    title: "Principal",
    items: [
      { to: "/dashboard", label: "Dashboard" },
      { to: "/cyberscore", label: "CyberScore" },
      { to: "/vulnerabilities", label: "Vulnerabilidades" },
    ],
  },
  {
    title: "Análisis",
    items: [
      { to: "/dependency-scan", label: "Dependencias" },
      { to: "/website-scan", label: "Sitio web" },
      { to: "/api-security-scan", label: "APIs" },
      { to: "/backups-checklist", label: "Backups" },
    ],
  },
  {
    title: "Gestión",
    items: [
      { to: "/users-permissions", label: "Usuarios" },
      { to: "/score-history", label: "Historial" },
      { to: "/reports", label: "Reportes" },
      { to: "/ai-assistant", label: "Asistente" },
    ],
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { logout } = useAuth();

  function linkClass({ isActive }: { isActive: boolean }) {
    return isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink;
  }

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          Cyber<span>Score</span>
        </div>

        {NAV_SECTIONS.map((section) => (
          <div key={section.title} className={styles.navSection}>
            <div className={styles.navSectionTitle}>{section.title}</div>
            {section.items.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end>
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}

        <div className={styles.footer}>
          <NavLink to="/company-profile" className={linkClass} end>
            Perfil de empresa
          </NavLink>
          <button onClick={() => logout()} className={styles.logoutButton}>
            Cerrar sesión
          </button>
        </div>
      </aside>
      <main className={styles.main}>{children}</main>
    </div>
  );
}