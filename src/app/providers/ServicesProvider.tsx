import { createContext, useContext, type ReactNode } from "react";
import type { ICyberScoreRepository } from "../../core/interfaces/ICyberScoreRepository";
import type { IAuthService } from "../../core/interfaces/IAuthService";
import type { IVulnerabilityRepository } from "../../core/interfaces/IVulnerabilityRepository";
import type { IBackupsChecklistRepository } from "../../core/interfaces/IBackupsChecklistRepository";
import type { IWebsiteScanner } from "../../core/interfaces/IWebsiteScanner";
import type { IUserRepository } from "../../core/interfaces/IUserRepository";
import type { IApiSecurityScanner } from "../../core/interfaces/IApiSecurityScanner";
import type { ICompanyRepository } from "../../core/interfaces/ICompanyRepository";
import type { IScoreHistoryRepository } from "../../core/interfaces/IScoreHistoryRepository";
import type { IAiAssistantService } from "../../core/interfaces/IAiAssistantService";
import { MockCyberScoreRepository } from "../../infrastructure/mocks/MockCyberScoreRepository";
import { MockAuthService } from "../../infrastructure/mocks/MockAuthService";
import { MockVulnerabilityRepository } from "../../infrastructure/mocks/MockVulnerabilityRepository";
import { MockBackupsChecklistRepository } from "../../infrastructure/mocks/MockBackupsChecklistRepository";
import { MockWebsiteScanner } from "../../infrastructure/mocks/MockWebsiteScanner";
import { MockUserRepository } from "../../infrastructure/mocks/MockUserRepository";
import { ApiConfigScanner } from "../../infrastructure/scanners/ApiConfigScanner";
import { MockCompanyRepository } from "../../infrastructure/mocks/MockCompanyRepository";
import { MockScoreHistoryRepository } from "../../infrastructure/mocks/MockScoreHistoryRepository";
import { MockAiAssistantService } from "../../infrastructure/mocks/MockAiAssistantService";

export interface Services {
  cyberScoreRepository: ICyberScoreRepository;
  authService: IAuthService;
  vulnerabilityRepository: IVulnerabilityRepository;
  backupsChecklistRepository: IBackupsChecklistRepository;
  websiteScanner: IWebsiteScanner;
  userRepository: IUserRepository;
  apiSecurityScanner: IApiSecurityScanner;
  companyRepository: ICompanyRepository;
  scoreHistoryRepository: IScoreHistoryRepository;
  aiAssistantService: IAiAssistantService;
}

const services: Services = {
  cyberScoreRepository: new MockCyberScoreRepository(),
  authService: new MockAuthService(),
  vulnerabilityRepository: new MockVulnerabilityRepository(),
  backupsChecklistRepository: new MockBackupsChecklistRepository(),
  websiteScanner: new MockWebsiteScanner(),
  userRepository: new MockUserRepository(),
  apiSecurityScanner: new ApiConfigScanner(),
  companyRepository: new MockCompanyRepository(),
  scoreHistoryRepository: new MockScoreHistoryRepository(),
  aiAssistantService: new MockAiAssistantService(),
};

const ServicesContext = createContext<Services | null>(null);

export function ServicesProvider({ children }: { children: ReactNode }) {
  return <ServicesContext.Provider value={services}>{children}</ServicesContext.Provider>;
}

export function useServices(): Services {
  const ctx = useContext(ServicesContext);
  if (!ctx) throw new Error("useServices debe usarse dentro de ServicesProvider");
  return ctx;
}
