import { useApiSecurityScan } from "../hooks/useApiSecurityScan";
import { Card } from "../../../shared/ui/Card";
import { Button } from "../../../shared/ui/Button";
import { FindingCard } from "../../../shared/ui/FindingCard";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./ApiSecurityScanPage.module.css";

const EXAMPLE = '[{"path":"/login","method":"POST","auth":false,"rateLimit":false},{"path":"/users","method":"GET","auth":true,"rateLimit":true}]';

export function ApiSecurityScanPage() {
  const { config, setConfig, findings, scan } = useApiSecurityScan();

  return (
    <PageShell>
      <PageHeader
        title="Evaluación de APIs"
        subtitle="Revisá autenticación y rate limiting de tus endpoints"
        breadcrumb="Análisis"
      />

      <p className={styles.description}>
        Describí tus endpoints en JSON para revisar autenticación y rate limiting.
      </p>

      <div className={styles.configArea}>
        <textarea
          className={styles.textarea}
          value={config}
          onChange={(e) => setConfig(e.target.value)}
          placeholder={EXAMPLE}
        />
        <div>
          <Button onClick={scan} disabled={!config.trim()}>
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
