import { useEffect, useState } from "react";
import type { CyberScore } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useScoreHistory(companyId: string) {
  const { scoreHistoryRepository } = useServices();
  const [history, setHistory] = useState<CyberScore[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    scoreHistoryRepository.getHistory(companyId).then((result) => {
      setHistory(result);
      setIsLoading(false);
    });
  }, [companyId, scoreHistoryRepository]);

  const trend = history.length >= 2 ? history[history.length - 1].overall - history[0].overall : 0;

  return { history, isLoading, trend };
}