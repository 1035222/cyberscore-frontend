import styles from "./SafeDialGauge.module.css";

interface SafeDialGaugeProps {
  score: number;
  size?: number;
}

const START_ANGLE = 145;
const SWEEP = 250;

function polarToCartesian(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: 100 + radius * Math.cos(rad), y: 100 + radius * Math.sin(rad) };
}

function getColor(score: number): string {
  if (score <= 40) return "var(--color-danger)";
  if (score <= 70) return "var(--color-warn)";
  return "var(--color-safe)";
}

export function SafeDialGauge({ score, size = 220 }: SafeDialGaugeProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const needleAngle = START_ANGLE + (clamped / 100) * SWEEP;
  const needleEnd = polarToCartesian(needleAngle, 64);
  const color = getColor(clamped);
  const majorTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={styles.dial}>
      <circle cx="100" cy="100" r="94" className={styles.rim} />
      <circle cx="100" cy="100" r="84" className={styles.face} />

      {majorTicks.map((value) => {
        const angle = START_ANGLE + (value / 100) * SWEEP;
        const isMajor = value % 50 === 0;
        const outer = polarToCartesian(angle, 84);
        const inner = polarToCartesian(angle, isMajor ? 68 : 74);
        return (
          <line key={value} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} className={isMajor ? styles.tickMajor : styles.tickMinor} />
        );
      })}

      <line x1="100" y1="100" x2={needleEnd.x} y2={needleEnd.y} className={styles.needle} style={{ stroke: color }} />
      <circle cx="100" cy="100" r="7" className={styles.hub} style={{ fill: color }} />

      <text x="100" y="128" textAnchor="middle" className={styles.scoreText} style={{ fill: color }}>
        {clamped}
      </text>
      <text x="100" y="145" textAnchor="middle" className={styles.scoreLabel}>
        CYBERSCORE
      </text>
    </svg>
  );
}