import { useEffect, useState } from "react";
import type { CyberScore, Vulnerability } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

interface UseDashboardResult {
  cyberScore: CyberScore | null;
  vulnerabilities: Vulnerability[];
  isLoading: boolean;
  error: string | null;
}

export function useDashboard(companyId: string): UseDashboardResult {
  const { cyberScoreRepository, vulnerabilityRepository } = useServices();
  const [cyberScore, setCyberScore] = useState<CyberScore | null>(null);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    Promise.all([
      cyberScoreRepository.getCyberScore(companyId),
      vulnerabilityRepository.getVulnerabilities(companyId),
    ])
      .then(([scoreResult, vulnResult]) => {
        if (cancelled) return;
        setCyberScore(scoreResult);
        setVulnerabilities(vulnResult);
      })
      .catch(() => {
        if (!cancelled) setError("No se pudo cargar el dashboard");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [companyId, cyberScoreRepository, vulnerabilityRepository]);

  return { cyberScore, vulnerabilities, isLoading, error };
}