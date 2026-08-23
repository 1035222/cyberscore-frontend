import type { ICompanyRepository } from "../../core/interfaces/ICompanyRepository";
import type { Company } from "../../core/entities";

const DEFAULT_COMPANY: Company = {
  id: "demo-company",
  name: "PYME Demo S.A.S.",
  industry: "Comercio",
  employeeCount: 25,
};

function storageKey(companyId: string): string {
  return `cyberscore_company_${companyId}`;
}

export class MockCompanyRepository implements ICompanyRepository {
  async getCompany(companyId: string): Promise<Company> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const raw = localStorage.getItem(storageKey(companyId));
    return raw ? (JSON.parse(raw) as Company) : { ...DEFAULT_COMPANY, id: companyId };
  }

  async updateCompany(companyId: string, data: Partial<Company>): Promise<Company> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const current = await this.getCompany(companyId);
    const updated = { ...current, ...data };
    localStorage.setItem(storageKey(companyId), JSON.stringify(updated));
    return updated;
  }
}