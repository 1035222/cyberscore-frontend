import type { IScoreHistoryRepository } from "../../core/interfaces/IScoreHistoryRepository";
import type { CyberScore } from "../../core/entities";

function daysAgo(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

const MOCK_HISTORY: CyberScore[] = [
  { overall: 42, calculatedAt: daysAgo(90), categories: [] },
  { overall: 48, calculatedAt: daysAgo(75), categories: [] },
  { overall: 51, calculatedAt: daysAgo(60), categories: [] },
  { overall: 55, calculatedAt: daysAgo(45), categories: [] },
  { overall: 60, calculatedAt: daysAgo(30), categories: [] },
  { overall: 63, calculatedAt: daysAgo(15), categories: [] },
  { overall: 68, calculatedAt: daysAgo(0), categories: [] },
];

export class MockScoreHistoryRepository implements IScoreHistoryRepository {
  async getHistory(_companyId: string): Promise<CyberScore[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return MOCK_HISTORY;
  }
}