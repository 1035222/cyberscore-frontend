import type { CyberScore } from "../../core/entities";
import type { ICyberScoreRepository } from "../../core/interfaces/ICyberScoreRepository";
import type { IScoreHistoryRepository } from "../../core/interfaces/IScoreHistoryRepository";
import type { IHttpClient } from "../../core/interfaces/IHttpClient";
import { mapCyberScore } from "./apiMappers";

/**
 * Loads and creates CyberScore snapshots through the backend.
 */
export class ApiCyberScoreRepository implements ICyberScoreRepository, IScoreHistoryRepository {
  private readonly http: IHttpClient;

  public constructor(http: IHttpClient) {
    this.http = http;
  }

  /**
   * Calculates a fresh CyberScore snapshot.
   * @returns Latest calculated CyberScore.
   */
  public async getCyberScore(): Promise<CyberScore> {
    const score = await this.http.post<Parameters<typeof mapCyberScore>[0]>("/cyberscore/calculate");
    return mapCyberScore(score);
  }

  /**
   * Loads chronological score history.
   * @returns CyberScore snapshots.
   */
  public async getHistory(): Promise<CyberScore[]> {
    const history = await this.http.get<Parameters<typeof mapCyberScore>[0][]>("/cyberscore/history");
    return history.map(mapCyberScore);
  }
}
