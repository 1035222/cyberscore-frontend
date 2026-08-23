import type { RiskSeverity } from "../../core/entities";
import styles from "./SeverityBadge.module.css";

const LABELS: Record<RiskSeverity, string> = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  critical: "Crítica",
};

export function SeverityBadge({ severity }: { severity: RiskSeverity }) {
  return <span className={`${styles.badge} ${styles[severity]}`}>{LABELS[severity]}</span>;
}