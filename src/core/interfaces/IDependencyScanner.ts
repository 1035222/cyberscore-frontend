import type { Finding } from "../entities";

export interface IDependencyScanner {
  scanPackageJson(rawContent: string): Finding[];
}