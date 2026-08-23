import type { RiskSeverity, Vulnerability } from "../../../core/entities";
import { useVulnerabilities } from "../hooks/useVulnerabilities";
import { SeverityBadge } from "../../../shared/ui/SeverityBadge";
import { Card } from "../../../shared/ui/Card";
import { Button } from "../../../shared/ui/Button";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./VulnerabilitiesPage.module.css";

const SEVERITIES: RiskSeverity[] = ["low", "medium", "high", "critical"];
const STATUSES: Vulnerability["status"][] = ["open", "in-progress", "resolved", "accepted-risk"];

const STATUS_LABELS: Record<Vulnerability["status"], string> = {
  open: "Abierta",
  "in-progress": "En progreso",
  resolved: "Resuelta",
  "accepted-risk": "Riesgo aceptado",
};

export function VulnerabilitiesPage() {
  const { vulnerabilities, isLoading, error, severityFilter, setSeverityFilter, changeStatus } = useVulnerabilities("demo-company");

  if (isLoading) return <p>Cargando vulnerabilidades...</p>;
  if (error) return <p style={{ color: "var(--color-danger)" }}>{error}</p>;

  return (
    <PageShell>
      <PageHeader
        title="Vulnerabilidades"
        subtitle="Gestioná y seguí el estado de cada hallazgo"
        breadcrumb="Principal"
      />

      <div className={styles.filters}>
        <Button variant={severityFilter === "all" ? "primary" : "secondary"} onClick={() => setSeverityFilter("all")}>
          Todas
        </Button>
        {SEVERITIES.map((s) => (
          <Button key={s} variant={severityFilter === s ? "primary" : "secondary"} onClick={() => setSeverityFilter(s)}>
            {s}
          </Button>
        ))}
      </div>

      {vulnerabilities.length === 0 && (
        <div className={styles.empty}>
          <p>No hay vulnerabilidades con ese filtro.</p>
        </div>
      )}

      <Card>
        {vulnerabilities.map((v) => (
          <div key={v.id} className={styles.vulnCard}>
            <div className={styles.vulnInfo}>
              <div className={styles.vulnTitle}>{v.title}</div>
              <div className={styles.vulnDescription}>{v.description}</div>
              <div className={styles.vulnFooter}>
                <span className={styles.vulnDate}>
                  Detectada: {v.detectedAt.toLocaleDateString("es-CO")}
                </span>
                <select
                  className={styles.statusSelect}
                  value={v.status}
                  onChange={(e) => changeStatus(v.id, e.target.value as Vulnerability["status"])}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABELS[s]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <SeverityBadge severity={v.severity} />
          </div>
        ))}
      </Card>
    </PageShell>
  );
}
