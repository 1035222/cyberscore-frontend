import { useWebsiteScan } from "../hooks/useWebsiteScan";
import { Card } from "../../../shared/ui/Card";
import { Button } from "../../../shared/ui/Button";
import { FindingCard } from "../../../shared/ui/FindingCard";
import { PageShell } from "../../../shared/ui/PageShell";
import { PageHeader } from "../../../shared/ui/PageHeader";
import styles from "./WebsiteScanPage.module.css";

export function WebsiteScanPage() {
  const { url, setUrl, findings, isScanning, scan } = useWebsiteScan();

  return (
    <PageShell>
      <PageHeader
        title="Evaluación de sitio web"
        subtitle="Análisis básico de configuración y seguridad"
        breadcrumb="Análisis"
      />

      <p className={styles.description}>
        Evaluación básica. El análisis completo de headers de seguridad se hace desde el backend (limitación de CORS del navegador).
      </p>

      <div className={styles.inputRow}>
        <input
          type="url"
          className={styles.urlInput}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://tuempresa.com"
        />
        <Button onClick={scan} disabled={!url.trim() || isScanning}>
          {isScanning ? "Analizando..." : "Analizar"}
        </Button>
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
