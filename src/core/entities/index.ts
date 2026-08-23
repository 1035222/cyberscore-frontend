export type RiskSeverity = "low" | "medium" | "high" | "critical";

export interface Company {
  id: string;
  name: string;
  industry?: string;
  employeeCount?: number;
}

export type Role = "admin" | "security-analyst" | "viewer";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  mfaEnabled: boolean;
}

export interface Finding {
  id: string;
  title: string;
  description: string;
  severity: RiskSeverity;
  category: string;
}

export interface Vulnerability extends Finding {
  status: "open" | "in-progress" | "resolved" | "accepted-risk";
  detectedAt: Date;
}

export interface CategoryScoreResult {
  category: string;
  score: number;
  weight: number;
  findings: Finding[];
}

export interface CyberScore {
  overall: number;
  categories: CategoryScoreResult[];
  calculatedAt: Date;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  effort: "low" | "medium" | "high";
  impact: "low" | "medium" | "high";
  relatedFindingId?: string;
}
export interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  checked: boolean;
}