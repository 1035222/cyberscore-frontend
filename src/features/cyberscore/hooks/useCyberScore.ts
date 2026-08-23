import { useEffect, useState } from "react";
import type { CyberScore } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

interface UseCyberScoreResult {
  data: CyberScore | null;
  isLoading: boolean;
  error: string | null;
}

export function useCyberScore(companyId: string): UseCyberScoreResult {
  const { cyberScoreRepository } = useServices();
  const [data, setData] = useState<CyberScore | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    cyberScoreRepository
      .getCyberScore(companyId)
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch(() => {
        if (!cancelled) setError("No se pudo cargar el CyberScore");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [companyId, cyberScoreRepository]);

  return { data, isLoading, error };
}
