import { useAiAssistant } from "../hooks/useAiAssistant";
import { SeverityBadge } from "../../../shared/ui/SeverityBadge";
import { Card } from "../../../shared/ui/Card";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./AiAssistantPage.module.css";

export function AiAssistantPage() {
  const { vulnerabilities, selectedId, explanation, isExplaining, explain } = useAiAssistant("demo-company");

  return (
    <PageShell>
      <PageHeader
        title="Asistente de seguridad"
        subtitle="Explicaciones en lenguaje simple sobre tus hallazgos"
        breadcrumb="Gestión"
      />

      <p className={styles.description}>
        Elegí una vulnerabilidad y te la explico en términos simples, con una recomendación de prioridad.
      </p>

      <div className={styles.list}>
        {vulnerabilities.map((v) => (
          <button
            key={v.id}
            onClick={() => explain(v.id)}
            className={`${styles.listItem} ${selectedId === v.id ? styles.listItemActive : ""}`}
          >
            <span>{v.title}</span>
            <SeverityBadge severity={v.severity} />
          </button>
        ))}
      </div>

      {isExplaining && <p className={styles.loading}>Generando explicación...</p>}

      {explanation && !isExplaining && (
        <Card className={styles.explanationCard}>
          <div className={styles.explanationText}>{explanation}</div>
        </Card>
      )}
    </PageShell>
  );
}
