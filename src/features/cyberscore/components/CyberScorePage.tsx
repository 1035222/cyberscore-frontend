import { SafeDialGauge } from "./SafeDialGauge";
import { useCyberScore } from "../hooks/useCyberScore";
import { Card } from "../../../shared/ui/Card";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./CyberScorePage.module.css";

export function CyberScorePage() {
  const { data, isLoading, error } = useCyberScore("demo-company");

  if (isLoading) return <p>Cargando CyberScore...</p>;
  if (error) return <p style={{ color: "var(--color-danger)" }}>{error}</p>;
  if (!data) return null;

  return (
    <PageShell>
      <PageHeader
        title="CyberScore"
        subtitle="Puntaje general y desglose por categoría"
        breadcrumb="Principal"
      />

      <Card>
        <div className={styles.scoreCard}>
          <SafeDialGauge score={data.overall} size={240} />
          <a href="/score-history" className={styles.scoreLink}>Ver historial →</a>
        </div>
      </Card>

      <Card>
        <h2 style={{ fontSize: "1.1rem", marginBottom: "var(--space-4)" }}>Resultados por categoría</h2>
        <div className={styles.categoriesCard}>
          {data.categories.map((cat) => (
            <div key={cat.category} className={styles.categoryRow}>
              <div style={{ flex: 1 }}>
                <div className={styles.categoryName}>{cat.category}</div>
                <div className={styles.categoryBar}>
                  <div className={styles.categoryBarFill} style={{ width: `${Math.min(cat.score, 100)}%` }} />
                </div>
              </div>
              <span className={styles.categoryScore}>{cat.score}</span>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
