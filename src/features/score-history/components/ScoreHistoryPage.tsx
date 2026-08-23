import { useScoreHistory } from "../hooks/useScoreHistory";
import { Card } from "../../../shared/ui/Card";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./ScoreHistoryPage.module.css";

export function ScoreHistoryPage() {
  const { history, isLoading, trend } = useScoreHistory("demo-company");

  if (isLoading) return <p>Cargando historial...</p>;

  const maxScore = Math.max(...history.map((h) => h.overall), 100);

  return (
    <PageShell>
      <PageHeader
        title="Historial de CyberScore"
        subtitle="Evolución de tu postura de seguridad en el tiempo"
        breadcrumb="Principal"
        action={
          history.length > 1 ? (
            <div className={`${styles.trend} ${trend >= 0 ? styles.trendUp : styles.trendDown}`}>
              {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)} puntos
            </div>
          ) : undefined
        }
      />

      <Card className={styles.chartCard}>
        {history.map((point, i) => (
          <div key={i} className={styles.chartBar}>
            <span className={styles.chartScore}>{point.overall}</span>
            <div
              className={styles.chartBarFill}
              style={{ height: `${(point.overall / maxScore) * 160}px` }}
            />
            <span className={styles.chartDate}>
              {point.calculatedAt.toLocaleDateString("es-CO", { day: "2-digit", month: "short" })}
            </span>
          </div>
        ))}
      </Card>
    </PageShell>
  );
}
