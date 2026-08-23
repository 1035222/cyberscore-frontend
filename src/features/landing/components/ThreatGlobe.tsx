import styles from "./ThreatGlobe.module.css";

const MERIDIANS = [30, 60, 90, 120];
const PARALLELS = [-80, -40, 0, 40, 80];
const THREATS = [
  { x: 110, y: 100 },
  { x: 195, y: 120 },
  { x: 150, y: 68 },
  { x: 95, y: 190 },
  { x: 205, y: 175 },
  { x: 145, y: 218 },
  { x: 172, y: 192 },
];

export function ThreatGlobe() {
  return (
    <div className={styles.wrap}>
      <svg viewBox="0 0 300 300" className={styles.globe}>
        <circle cx="150" cy="150" r="120" className={styles.rim} />
        <g className={styles.spin}>
          {MERIDIANS.map((rx) => (
            <ellipse key={rx} cx="150" cy="150" rx={rx} ry="120" className={styles.meridian} />
          ))}
          {PARALLELS.map((dy) => (
            <ellipse
              key={dy}
              cx="150"
              cy={150 + dy}
              rx="120"
              ry={Math.sqrt(120 * 120 - dy * dy) * 0.32}
              className={styles.parallel}
            />
          ))}
          {THREATS.map((t, i) => (
            <g key={i}>
              <circle cx={t.x} cy={t.y} r="3" className={styles.threat} />
              <circle cx={t.x} cy={t.y} r="3" className={styles.threatPing} style={{ animationDelay: `${i * 0.5}s` }} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}