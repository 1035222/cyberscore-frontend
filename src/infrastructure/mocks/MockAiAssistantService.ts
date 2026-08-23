import type { IAiAssistantService } from "../../core/interfaces/IAiAssistantService";
import type { Finding } from "../../core/entities";

const SEVERITY_INTRO: Record<Finding["severity"], string> = {
  critical: "Esto es urgente y debería resolverse hoy mismo.",
  high: "Esto debería estar en tu lista de prioridades de esta semana.",
  medium: "Vale la pena atenderlo en las próximas semanas.",
  low: "No es urgente, pero conviene tenerlo en el radar.",
};

export class MockAiAssistantService implements IAiAssistantService {
  async explainFinding(finding: Finding): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, 800));

    return `${SEVERITY_INTRO[finding.severity]}\n\n"${finding.title}" significa que ${finding.description.toLowerCase()}. En términos simples: un atacante podría aprovechar esto para acceder a información que no debería, o interrumpir el funcionamiento de tu sistema.\n\nRecomendación general: priorizá esto según el impacto en tu negocio y asigná a alguien del equipo (o a un proveedor externo) para resolverlo, documentando cuándo quedó solucionado.`;
  }
}