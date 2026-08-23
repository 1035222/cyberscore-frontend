import { useCallback, useEffect, useState } from "react";
import type { Vulnerability, RiskSeverity } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useVulnerabilities(companyId: string) {
  const { vulnerabilityRepository } = useServices();
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<RiskSeverity | "all">("all");

  const load = useCallback(() => {
    setIsLoading(true);
    setError(null);
    vulnerabilityRepository
      .getVulnerabilities(companyId)
      .then(setVulnerabilities)
      .catch(() => setError("No se pudieron cargar las vulnerabilidades"))
      .finally(() => setIsLoading(false));
  }, [companyId, vulnerabilityRepository]);

  useEffect(() => {
    load();
  }, [load]);

  async function changeStatus(id: string, status: Vulnerability["status"]) {
    await vulnerabilityRepository.updateStatus(id, status);
    setVulnerabilities((prev) => prev.map((v) => (v.id === id ? { ...v, status } : v)));
  }

  const filtered = severityFilter === "all" ? vulnerabilities : vulnerabilities.filter((v) => v.severity === severityFilter);

  return { vulnerabilities: filtered, isLoading, error, severityFilter, setSeverityFilter, changeStatus };
}