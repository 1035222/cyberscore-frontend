import { useReport } from "../hooks/useReport";
import { SeverityBadge } from "../../../shared/ui/SeverityBadge";
import { Card } from "../../../shared/ui/Card";
import { Button } from "../../../shared/ui/Button";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./ReportsPage.module.css";

export function ReportsPage() {
  const { cyberScore, vulnerabilities, isLoading, error } = useReport("demo-company");

  if (isLoading) return <p>Generando reporte...</p>;
  if (error) return <p style={{ color: "var(--color-danger)" }}>{error}</p>;
  if (!cyberScore) return null;

  const openCount = vulnerabilities.filter((v) => v.status === "open").length;
  const today = new Date().toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });

  return (
    <PageShell>
      <div className={`noPrint ${styles.header}`}>
        <PageHeader
          title="Reporte de CyberScore"
          subtitle="Resumen ejecutivo de seguridad"
        />
        <Button onClick={() => window.print()}>Descargar / Imprimir</Button>
      </div>

      <Card className={styles.reportCard}>
        <div className={styles.meta}>
          Generado el {today} · CyberScore PYME
        </div>

        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <div className={styles.summaryLabel}>CyberScore general</div>
            <div className={styles.summaryValue}>{cyberScore.overall} / 100</div>
          </div>
          <div className={styles.summaryItem}>
            <div className={styles.summaryLabel}>Vulnerabilidades abiertas</div>
            <div className={styles.summaryValue}>{openCount}</div>
          </div>
        </div>

        <div>
          <h2 className={styles.sectionTitle}>Score por categoría</h2>
          {cyberScore.categories.map((cat) => (
            <div key={cat.category} className={styles.categoryRow}>
              <span>{cat.category}</span>
              <strong style={{ fontFamily: "var(--font-mono)" }}>{cat.score}</strong>
            </div>
          ))}
        </div>

        <div>
          <h2 className={styles.sectionTitle}>Detalle de vulnerabilidades</h2>
          {vulnerabilities.map((v) => (
            <div key={v.id} className={styles.vulnRow}>
              <div className={styles.vulnHeader}>
                <strong>{v.title}</strong>
                <SeverityBadge severity={v.severity} />
              </div>
              <div className={styles.vulnMeta}>{v.description}</div>
              <span className={styles.vulnDate}>
                Estado: {v.status} · Detectada: {v.detectedAt.toLocaleDateString("es-CO")}
              </span>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
