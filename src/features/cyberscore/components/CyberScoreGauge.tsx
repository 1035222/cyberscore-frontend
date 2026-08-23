import styles from "./CyberScoreGauge.module.css";

interface CyberScoreGaugeProps {
  score: number;
}

function getRiskColor(score: number): string {
  if (score <= 40) return "#dc2626";
  if (score <= 70) return "#d97706";
  return "#16a34a";
}

export function CyberScoreGauge({ score }: CyberScoreGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const color = getRiskColor(clamped);

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.ring}
        style={{
          background: `conic-gradient(${color} ${clamped * 3.6}deg, #e5e7eb 0deg)`,
        }}
      >
        <div className={styles.inner}>
          <span className={styles.value} style={{ color }}>
            {clamped}
          </span>
          <span className={styles.label}>/ 100</span>
        </div>
      </div>
    </div>
  );
}
