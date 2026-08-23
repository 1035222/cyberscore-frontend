import { useDashboard } from "../hooks/useDashboard";
import { SafeDialGauge } from "../../cyberscore/components/SafeDialGauge";
import { SeverityBadge } from "../../../shared/ui/SeverityBadge";
import { Card } from "../../../shared/ui/Card";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./DashboardPage.module.css";

export function DashboardPage() {
  const { cyberScore, vulnerabilities, isLoading, error } = useDashboard("demo-company");

  if (isLoading) return <p className={styles.loading}>Cargando dashboard...</p>;
  if (error) return <p style={{ color: "var(--color-danger)" }}>{error}</p>;

  const topVulnerabilities = vulnerabilities.slice(0, 3);

  return (
    <PageShell>
      <PageHeader
        title="Dashboard"
        subtitle="Panel general de tu postura de seguridad"
        breadcrumb="Principal"
      />

      {cyberScore && (
        <Card>
          <div className={styles.scoreCard}>
            <SafeDialGauge score={cyberScore.overall} />
            <div className={styles.scoreInfo}>
              <p className={styles.scoreDescription}>
                Tu puntaje refleja el estado combinado de las categorías evaluadas. 
                Un valor más alto indica una postura de seguridad más sólida.
              </p>
              <a href="/cyberscore" className={styles.scoreLink}>Ver desglose completo →</a>
            </div>
          </div>
        </Card>
      )}

      <Card>
        <h2 style={{ fontSize: "1.1rem", marginBottom: "var(--space-4)" }}>Vulnerabilidades recientes</h2>
        {topVulnerabilities.map((v) => (
          <div key={v.id} className={styles.vulnCard}>
            <div className={styles.vulnInfo}>
              <div className={styles.vulnTitle}>{v.title}</div>
              <div className={styles.vulnDescription}>{v.description}</div>
              <span className={styles.vulnDate}>
                Detectada: {v.detectedAt.toLocaleDateString("es-CO")}
              </span>
            </div>
            <SeverityBadge severity={v.severity} />
          </div>
        ))}
        <a href="/vulnerabilities" className={styles.seeAll}>
          Ver todas →
        </a>
      </Card>
    </PageShell>
  );
}
