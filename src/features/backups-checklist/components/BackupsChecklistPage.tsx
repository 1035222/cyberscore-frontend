import { useBackupsChecklist } from "../hooks/useBackupsChecklist";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./BackupsChecklistPage.module.css";

export function BackupsChecklistPage() {
  const { items, isLoading, toggle, completedCount, total, progress } = useBackupsChecklist("demo-company");

  if (isLoading) return <p>Cargando checklist...</p>;

  const isComplete = progress === 100;

  return (
    <PageShell>
      <PageHeader
        title="Checklist de Backups"
        subtitle="Verificá las buenas prácticas de respaldo de tu empresa"
        breadcrumb="Análisis"
      />

      <div className={styles.progressSection}>
        <div className={styles.progressHeader}>
          <span>Progreso</span>
          <span className={styles.progressCount}>{completedCount} / {total}</span>
        </div>
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{
              width: `${progress}%`,
              background: isComplete ? "var(--color-safe)" : "var(--color-brass)",
            }}
          />
        </div>
      </div>

      <div className={styles.checklist}>
        {items.map((item) => (
          <label key={item.id} className={styles.checkItem}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={item.checked}
              onChange={(e) => toggle(item.id, e.target.checked)}
            />
            <div className={styles.checkContent}>
              <div className={item.checked ? styles.checkLabelChecked : styles.checkLabel}>
                {item.label}
              </div>
              <div className={styles.checkDescription}>{item.description}</div>
            </div>
          </label>
        ))}
      </div>
    </PageShell>
  );
}
