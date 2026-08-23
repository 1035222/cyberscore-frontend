import type { Company } from "../entities";

export interface ICompanyRepository {
  getCompany(companyId: string): Promise<Company>;
  updateCompany(companyId: string, data: Partial<Company>): Promise<Company>;
}