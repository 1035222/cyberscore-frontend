import type { Finding } from "../../core/entities";
import { SeverityBadge } from "./SeverityBadge";
import styles from "./FindingCard.module.css";

export function FindingCard({ finding }: { finding: Finding }) {
  return (
    <div className={styles.row}>
      <div className={styles.text}>
        <strong>{finding.title}</strong>
        <p>{finding.description}</p>
      </div>
      <SeverityBadge severity={finding.severity} />
    </div>
  );
}