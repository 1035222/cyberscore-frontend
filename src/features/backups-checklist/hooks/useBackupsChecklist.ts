import { useEffect, useState } from "react";
import type { ChecklistItem } from "../../../core/entities";
import { useServices } from "../../../app/providers/ServicesProvider";

export function useBackupsChecklist(companyId: string) {
  const { backupsChecklistRepository } = useServices();
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    backupsChecklistRepository.getChecklist(companyId).then((result) => {
      setItems(result);
      setIsLoading(false);
    });
  }, [companyId, backupsChecklistRepository]);

  async function toggle(itemId: string, checked: boolean) {
    setItems((prev) => prev.map((i) => (i.id === itemId ? { ...i, checked } : i)));
    await backupsChecklistRepository.toggleItem(companyId, itemId, checked);
  }

  const completedCount = items.filter((i) => i.checked).length;
  const progress = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  return { items, isLoading, toggle, completedCount, total: items.length, progress };
}