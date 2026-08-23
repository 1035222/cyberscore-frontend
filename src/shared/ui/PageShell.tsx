import type { ReactNode } from "react";
import styles from "./PageShell.module.css";

interface PageShellProps {
  children: ReactNode;
  maxWidth?: number;
}

export function PageShell({ children, maxWidth = 720 }: PageShellProps) {
  return <div className={styles.shell} style={{ maxWidth }}>{children}</div>;
}
