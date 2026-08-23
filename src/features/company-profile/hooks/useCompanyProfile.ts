import { useEffect, useState } from "react";
import type { Company } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useCompanyProfile(companyId: string) {
  const { companyRepository } = useServices();
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    companyRepository.getCompany(companyId).then((result) => {
      setCompany(result);
      setIsLoading(false);
    });
  }, [companyId, companyRepository]);

  async function save(data: Partial<Company>) {
    setIsSaving(true);
    const updated = await companyRepository.updateCompany(companyId, data);
    setCompany(updated);
    setIsSaving(false);
  }

  return { company, isLoading, isSaving, save };
}