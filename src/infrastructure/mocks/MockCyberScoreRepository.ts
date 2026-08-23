import type { ICyberScoreRepository } from "../../core/interfaces/ICyberScoreRepository";
import type { CyberScore } from "../../core/entities";

export class MockCyberScoreRepository implements ICyberScoreRepository {
  async getCyberScore(_companyId: string): Promise<CyberScore> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    return {
      overall: 68,
      calculatedAt: new Date(),
      categories: [
        {
          category: "Sitio web",
          score: 75,
          weight: 0.2,
          findings: [
            { id: "f1", title: "Certificado SSL correcto", description: "HTTPS configurado sin errores", severity: "low", category: "website" },
          ],
        },
        {
          category: "Dependencias",
          score: 55,
          weight: 0.25,
          findings: [
            { id: "f2", title: "3 paquetes con vulnerabilidades conocidas", description: "Revisar package-lock.json", severity: "high", category: "dependencies" },
          ],
        },
        {
          category: "APIs",
          score: 70,
          weight: 0.2,
          findings: [
            { id: "f3", title: "Falta rate limiting en 2 endpoints", description: "Riesgo de abuso/DoS", severity: "medium", category: "api" },
          ],
        },
        {
          category: "Usuarios y permisos",
          score: 60,
          weight: 0.2,
          findings: [
            { id: "f4", title: "MFA no obligatorio para admins", description: "40% de los admins sin MFA activo", severity: "high", category: "users" },
          ],
        },
        {
          category: "Backups",
          score: 80,
          weight: 0.15,
          findings: [],
        },
      ],
    };
  }
}
