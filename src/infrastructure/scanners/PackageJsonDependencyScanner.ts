import type { IDependencyScanner } from "../../core/interfaces/IDependencyScanner";
import type { Finding } from "../../core/entities";
import { KNOWN_COMPROMISED_PACKAGES } from "./KnownCompromisedPackages";

export class PackageJsonDependencyScanner implements IDependencyScanner {
  scanPackageJson(rawContent: string): Finding[] {
    let parsed: { dependencies?: Record<string, string>; devDependencies?: Record<string, string> };

    try {
      parsed = JSON.parse(rawContent);
    } catch {
      return [
        {
          id: "parse-error",
          title: "No se pudo leer el archivo",
          description: "El contenido pegado no es un package.json válido (JSON inválido)",
          severity: "medium",
          category: "dependencies",
        },
      ];
    }

    const allDeps = { ...parsed.dependencies, ...parsed.devDependencies };
    const findings: Finding[] = [];

    for (const depName of Object.keys(allDeps)) {
      const match = KNOWN_COMPROMISED_PACKAGES.find((p) => p.name === depName);
      if (match) {
        findings.push({
          id: `dep-${depName}`,
          title: `Paquete comprometido: ${depName}`,
          description: `${match.reason} · Versiones afectadas: ${match.affectedVersions} · Versión en tu proyecto: ${allDeps[depName]}`,
          severity: match.severity,
          category: "dependencies",
        });
      }
    }

    if (findings.length === 0) {
      findings.push({
        id: "no-matches",
        title: "Sin coincidencias con paquetes comprometidos conocidos",
        description: `Se revisaron ${Object.keys(allDeps).length} dependencias contra la lista actual. Esto no reemplaza un npm audit ni un escaneo de CVEs completo.`,
        severity: "low",
        category: "dependencies",
      });
    }

    return findings;
  }
}