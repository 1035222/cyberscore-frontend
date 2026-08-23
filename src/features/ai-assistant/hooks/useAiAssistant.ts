import { useEffect, useState } from "react";
import type { Vulnerability } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useAiAssistant(companyId: string) {
  const { vulnerabilityRepository, aiAssistantService } = useServices();
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isExplaining, setIsExplaining] = useState(false);

  useEffect(() => {
    vulnerabilityRepository.getVulnerabilities(companyId).then(setVulnerabilities);
  }, [companyId, vulnerabilityRepository]);

  async function explain(vulnerabilityId: string) {
    const vuln = vulnerabilities.find((v) => v.id === vulnerabilityId);
    if (!vuln) return;
    setSelectedId(vulnerabilityId);
    setIsExplaining(true);
    setExplanation(null);
    const result = await aiAssistantService.explainFinding(vuln);
    setExplanation(result);
    setIsExplaining(false);
  }

  return { vulnerabilities, selectedId, explanation, isExplaining, explain };
}