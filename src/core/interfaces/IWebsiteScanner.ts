import type { Finding } from "../entities";

export interface IWebsiteScanner {
  scanUrl(url: string): Promise<Finding[]>;
}