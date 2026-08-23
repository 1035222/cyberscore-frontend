import { useState } from "react";
import type { Finding } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useApiSecurityScan() {
  const { apiSecurityScanner } = useServices();
  const [config, setConfig] = useState("");
  const [findings, setFindings] = useState<Finding[] | null>(null);

  function scan() {
    setFindings(apiSecurityScanner.scanEndpointConfig(config));
  }

  return { config, setConfig, findings, scan };
}