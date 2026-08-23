import type { CategoryScoreResult, CyberScore, Finding, Recommendation, User, Vulnerability } from "../../core/entities";

interface BackendUser {
  id: string;
  email: string;
  name: string;
  role: User["role"];
  mfaEnabled?: boolean;
  mfa_enabled?: boolean;
}

interface BackendFinding {
  id: string;
  title: string;
  description: string;
  severity: Finding["severity"];
  category: string;
}

interface BackendVulnerability extends BackendFinding {
  status: Vulnerability["status"];
  detectedAt?: string;
  detected_at?: string;
}

interface BackendCategory {
  category: string;
  score: number;
  weight: number;
  findings?: BackendFinding[];
}

interface BackendCyberScore {
  overall: number;
  categories: BackendCategory[];
  calculatedAt?: string;
  calculated_at?: string;
}

interface BackendRecommendation {
  id: string;
  title: string;
  description: string;
  priority: Recommendation["priority"];
  effort: Recommendation["effort"];
  impact: Recommendation["impact"];
  vulnerabilityId?: string;
  vulnerability_id?: string;
}

/**
 * Converts backend user casing to the frontend entity.
 * @param user Backend user payload.
 * @returns Frontend user.
 */
export function mapUser(user: BackendUser): User {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    mfaEnabled: user.mfaEnabled ?? user.mfa_enabled ?? false,
  };
}

/**
 * Converts backend finding payloads to frontend findings.
 * @param finding Backend finding payload.
 * @returns Frontend finding.
 */
export function mapFinding(finding: BackendFinding): Finding {
  return {
    id: finding.id,
    title: finding.title,
    description: finding.description,
    severity: finding.severity,
    category: finding.category,
  };
}

/**
 * Converts backend vulnerability payloads to frontend vulnerabilities.
 * @param vulnerability Backend vulnerability payload.
 * @returns Frontend vulnerability.
 */
export function mapVulnerability(vulnerability: BackendVulnerability): Vulnerability {
  return {
    ...mapFinding(vulnerability),
    status: vulnerability.status,
    detectedAt: new Date(vulnerability.detectedAt ?? vulnerability.detected_at ?? Date.now()),
  };
}

/**
 * Converts backend CyberScore payloads to frontend CyberScore.
 * @param score Backend score payload.
 * @returns Frontend CyberScore.
 */
export function mapCyberScore(score: BackendCyberScore): CyberScore {
  return {
    overall: score.overall,
    calculatedAt: new Date(score.calculatedAt ?? score.calculated_at ?? Date.now()),
    categories: score.categories.map((category): CategoryScoreResult => ({
      category: category.category,
      score: category.score,
      weight: category.weight,
      findings: (category.findings ?? []).map(mapFinding),
    })),
  };
}

/**
 * Converts backend recommendation payloads to frontend recommendations.
 * @param recommendation Backend recommendation payload.
 * @returns Frontend recommendation.
 */
export function mapRecommendation(recommendation: BackendRecommendation): Recommendation {
  return {
    id: recommendation.id,
    title: recommendation.title,
    description: recommendation.description,
    priority: recommendation.priority,
    effort: recommendation.effort,
    impact: recommendation.impact,
    relatedFindingId: recommendation.vulnerabilityId ?? recommendation.vulnerability_id,
  };
}
