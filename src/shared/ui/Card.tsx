import type { ReactNode, HTMLAttributes } from "react";
import styles from "./Card.module.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function Card({ children, className, interactive, ...rest }: CardProps) {
  return (
    <div className={`${styles.card} ${interactive ? styles.cardInteractive : ""} ${className ?? ""}`} {...rest}>
      {children}
    </div>
  );
}
