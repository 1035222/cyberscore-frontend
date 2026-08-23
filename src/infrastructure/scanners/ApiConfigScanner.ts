import type { IApiSecurityScanner } from "../../core/interfaces/IApiSecurityScanner";
import type { Finding } from "../../core/entities";

interface EndpointConfig {
  path: string;
  method: string;
  auth: boolean;
  rateLimit: boolean;
}

export class ApiConfigScanner implements IApiSecurityScanner {
  scanEndpointConfig(rawConfig: string): Finding[] {
    let endpoints: EndpointConfig[];

    try {
      endpoints = JSON.parse(rawConfig);
      if (!Array.isArray(endpoints)) throw new Error("not an array");
    } catch {
      return [
        {
          id: "parse-error",
          title: "No se pudo leer la configuración",
          description: 'Formato esperado: [{"path":"/login","method":"POST","auth":false,"rateLimit":false}]',
          severity: "medium",
          category: "api",
        },
      ];
    }

    const findings: Finding[] = [];

    for (const ep of endpoints) {
      if (!ep.auth && !["GET"].includes(ep.method?.toUpperCase())) {
        findings.push({
          id: `no-auth-${ep.path}`,
          title: `Endpoint sin autenticación: ${ep.method} ${ep.path}`,
          description: "Un endpoint que modifica datos sin requerir autenticación es una vulnerabilidad seria",
          severity: "high",
          category: "api",
        });
      }
      if (!ep.rateLimit) {
        findings.push({
          id: `no-rate-limit-${ep.path}`,
          title: `Sin rate limiting: ${ep.method} ${ep.path}`,
          description: "Expuesto a abuso, fuerza bruta o denegación de servicio",
          severity: "medium",
          category: "api",
        });
      }
    }

    if (findings.length === 0) {
      findings.push({
        id: "no-issues",
        title: "Sin problemas detectados en la configuración",
        description: `Se revisaron ${endpoints.length} endpoints`,
        severity: "low",
        category: "api",
      });
    }

    return findings;
  }
}