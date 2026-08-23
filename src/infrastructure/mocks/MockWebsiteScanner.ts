import type { IWebsiteScanner } from "../../core/interfaces/IWebsiteScanner";
import type { Finding } from "../../core/entities";

export class MockWebsiteScanner implements IWebsiteScanner {
  async scanUrl(url: string): Promise<Finding[]> {
    await new Promise((resolve) => setTimeout(resolve, 900));

    const findings: Finding[] = [];
    let parsed: URL;

    try {
      parsed = new URL(url);
    } catch {
      return [
        { id: "invalid-url", title: "URL inválida", description: "Ingresá una URL completa, ej: https://ejemplo.com", severity: "medium", category: "website" },
      ];
    }

    if (parsed.protocol !== "https:") {
      findings.push({
        id: "no-https",
        title: "El sitio no usa HTTPS",
        description: "El tráfico viaja sin cifrar, expuesto a interceptación",
        severity: "critical",
        category: "website",
      });
    } else {
      findings.push({
        id: "has-https",
        title: "HTTPS configurado",
        description: "El sitio sirve contenido sobre una conexión cifrada",
        severity: "low",
        category: "website",
      });
    }

    findings.push({
      id: "headers-pending",
      title: "Headers de seguridad no verificados desde el navegador",
      description: "CSP, HSTS, X-Frame-Options y similares requieren verificarse desde el backend por restricciones de CORS del navegador",
      severity: "medium",
      category: "website",
    });

    return findings;
  }
}