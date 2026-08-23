import type { IBackupsChecklistRepository } from "../../core/interfaces/IBackupsChecklistRepository";
import type { ChecklistItem } from "../../core/entities";

const DEFAULT_ITEMS: ChecklistItem[] = [
  { id: "b1", label: "Backups automáticos configurados", description: "Los backups corren solos, sin intervención manual", checked: false },
  { id: "b2", label: "Backups en ubicación separada", description: "No dependen del mismo servidor/disco que los datos originales", checked: false },
  { id: "b3", label: "Backups probados con restauración real", description: "Se verificó al menos una vez que un backup se puede restaurar", checked: false },
  { id: "b4", label: "Backups encriptados", description: "Los archivos de backup están cifrados en reposo", checked: false },
  { id: "b5", label: "Frecuencia definida y documentada", description: "Hay una política clara de cada cuánto se respalda", checked: false },
  { id: "b6", label: "Retención definida", description: "Se sabe cuánto tiempo se guardan los backups antes de eliminarlos", checked: false },
];

function storageKey(companyId: string): string {
  return `cyberscore_backups_checklist_${companyId}`;
}

export class MockBackupsChecklistRepository implements IBackupsChecklistRepository {
  async getChecklist(companyId: string): Promise<ChecklistItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const raw = localStorage.getItem(storageKey(companyId));
    return raw ? (JSON.parse(raw) as ChecklistItem[]) : DEFAULT_ITEMS;
  }

  async toggleItem(companyId: string, itemId: string, checked: boolean): Promise<void> {
    const current = await this.getChecklist(companyId);
    const updated = current.map((item) => (item.id === itemId ? { ...item, checked } : item));
    localStorage.setItem(storageKey(companyId), JSON.stringify(updated));
  }
}