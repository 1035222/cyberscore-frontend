import type { Finding } from "../entities";

export interface IAiAssistantService {
  explainFinding(finding: Finding): Promise<string>;
}