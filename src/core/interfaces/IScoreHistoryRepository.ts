import type { CyberScore } from "../entities";

export interface IScoreHistoryRepository {
  getHistory(companyId: string): Promise<CyberScore[]>;
}