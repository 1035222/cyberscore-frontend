export interface CompromisedPackageEntry {
  name: string;
  affectedVersions: string;
  severity: "low" | "medium" | "high" | "critical";
  reason: string;
}

export const KNOWN_COMPROMISED_PACKAGES: CompromisedPackageEntry[] = [
  { name: "keyv", affectedVersions: "<=6.0.0", severity: "critical", reason: "Preinstall malicioso que roba credenciales (ago 2026)" },
  { name: "cacheable", affectedVersions: "*", severity: "critical", reason: "Comprometido junto con keyv, mismo mantenedor (ago 2026)" },
  { name: "flat-cache", affectedVersions: "*", severity: "critical", reason: "Comprometido junto con keyv, mismo mantenedor (ago 2026)" },
  { name: "file-entry-cache", affectedVersions: "*", severity: "critical", reason: "Comprometido junto con keyv, mismo mantenedor (ago 2026)" },
  { name: "axios", affectedVersions: "afectado en release de marzo 2026", severity: "high", reason: "Cuenta de mantenedor comprometida, malware inyectado (mar 2026)" },
  { name: "node-ipc", affectedVersions: "*", severity: "high", reason: "Releases maliciosos reportados (may 2026)" },
];
