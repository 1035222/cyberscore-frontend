import { useState } from "react";
import type { Finding } from "../../../core/entities";
import { PackageJsonDependencyScanner } from "../../../infrastructure/scanners/PackageJsonDependencyScanner";

const scanner = new PackageJsonDependencyScanner();

export function useDependencyScan() {
  const [content, setContent] = useState("");
  const [findings, setFindings] = useState<Finding[] | null>(null);

  function scan() {
    setFindings(scanner.scanPackageJson(content));
  }

  return { content, setContent, findings, scan };
}