import type { CategoryScoreResult } from "../entities";

export interface IScoreStrategy {
  readonly category: string;
  calculate(data: unknown): CategoryScoreResult;
}
