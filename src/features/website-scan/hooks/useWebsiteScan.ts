import { useState } from "react";
import type { Finding } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useWebsiteScan() {
  const { websiteScanner } = useServices();
  const [url, setUrl] = useState("");
  const [findings, setFindings] = useState<Finding[] | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  async function scan() {
    setIsScanning(true);
    const result = await websiteScanner.scanUrl(url);
    setFindings(result);
    setIsScanning(false);
  }

  return { url, setUrl, findings, isScanning, scan };
}