import type { Finding } from "../entities";

export interface IApiSecurityScanner {
  scanEndpointConfig(rawConfig: string): Finding[];
}