import styles from "./LoadingState.module.css";

interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = "Cargando..." }: LoadingStateProps) {
  return (
    <div className={styles.state}>
      <div className={styles.spinner} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
