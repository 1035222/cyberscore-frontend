import { useDependencyScan } from "../hooks/useDependencyScan";
import { Card } from "../../../shared/ui/Card";
import { Button } from "../../../shared/ui/Button";
import { FindingCard } from "../../../shared/ui/FindingCard";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./DependencyScanPage.module.css";

export function DependencyScanPage() {
  const { content, setContent, findings, scan } = useDependencyScan();

  return (
    <PageShell>
      <PageHeader
        title="Análisis de dependencias"
        subtitle="Revisá tu package.json contra paquetes comprometidos conocidos"
        breadcrumb="Análisis"
      />

      <p className={styles.description}>
        Pegá el contenido de tu <code>package.json</code> para revisarlo contra la lista de paquetes comprometidos conocidos.
      </p>

      <div className={styles.inputArea}>
        <textarea
          className={styles.textarea}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder='{"dependencies": {"react": "^19.0.0"}}'
        />
        <div>
          <Button onClick={scan} disabled={!content.trim()}>
            Analizar
          </Button>
        </div>
      </div>

      {findings && (
        <Card className={styles.findingsCard}>
          {findings.map((f) => (
            <FindingCard key={f.id} finding={f} />
          ))}
        </Card>
      )}
    </PageShell>
  );
}
