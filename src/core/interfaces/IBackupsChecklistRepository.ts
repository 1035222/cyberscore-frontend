import type { ChecklistItem } from "../entities";

export interface IBackupsChecklistRepository {
  getChecklist(companyId: string): Promise<ChecklistItem[]>;
  toggleItem(companyId: string, itemId: string, checked: boolean): Promise<void>;
}