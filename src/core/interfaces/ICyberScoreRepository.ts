import type { CyberScore } from "../entities";

export interface ICyberScoreRepository {
  getCyberScore(companyId: string): Promise<CyberScore>;
}
